import {
	expiredCookies,
	rewriteBody,
	rewriteSetCookie,
	shouldRewriteBody
} from "../../server/apiRules";

const UPSTREAM = "https://dummyjson.com";

// only the endpoints the app uses (checked after removing the /api prefix)
const ALLOWED_PATH = /^\/(products|auth|users)(\/|\?|$)/;

// only these cookies are sent upstream, so other site cookies
// (analytics, chat widget) never reach DummyJSON
const FORWARDED_COOKIES = ["accessToken", "refreshToken"];

// fetch() has already decoded the body, so the original encoding and length headers no longer apply
const SKIPPED_RESPONSE_HEADERS = [
	"content-encoding",
	"content-length",
	"transfer-encoding",
	"connection",
	"set-cookie"
];

function errorResponse(status: number, message: string): Response {
	return Response.json({ message }, { status });
}

function pickCookies(cookieHeader: string): string {
	return cookieHeader
		.split(";")
		.map((cookie) => cookie.trim())
		.filter((cookie) =>
			FORWARDED_COOKIES.some((name) => cookie.startsWith(`${name}=`))
		)
		.join("; ");
}

export default async (request: Request): Promise<Response> => {
	const incoming = new URL(request.url);
	const path = incoming.pathname.replace(/^\/api/, "") + incoming.search;

	// DummyJSON has no logout, so signing out means expiring the cookies here
	if (incoming.pathname === "/api/auth/logout") {
		if (request.method !== "POST") return new Response(null, { status: 405 });

		const headers = new Headers();
		for (const setCookie of expiredCookies()) {
			headers.append("set-cookie", setCookie);
		}
		return new Response(null, { status: 204, headers });
	}

	if (!ALLOWED_PATH.test(path)) return errorResponse(404, "Not found");

	const upstreamHeaders = new Headers();
	const contentType = request.headers.get("content-type");
	if (contentType) upstreamHeaders.set("content-type", contentType);

	const cookie = pickCookies(request.headers.get("cookie") ?? "");
	if (cookie) upstreamHeaders.set("cookie", cookie);

	const hasBody = request.method !== "GET" && request.method !== "HEAD";

	let upstream: Response;
	try {
		upstream = await fetch(`${UPSTREAM}${path}`, {
			method: request.method,
			headers: upstreamHeaders,
			body: hasBody ? await request.text() : undefined,
			redirect: "manual"
		});
	} catch {
		return errorResponse(502, "Could not reach the API");
	}

	const headers = new Headers();
	upstream.headers.forEach((value, name) => {
		if (!SKIPPED_RESPONSE_HEADERS.includes(name)) headers.set(name, value);
	});
	for (const setCookie of upstream.headers.getSetCookie()) {
		headers.append("set-cookie", rewriteSetCookie(setCookie));
	}

	if (!shouldRewriteBody(path)) {
		return new Response(upstream.body, { status: upstream.status, headers });
	}

	// login, refresh and /auth/me carry tokens or personal data: never cache them
	const text = await upstream.text();
	headers.set("cache-control", "no-store");
	return new Response(rewriteBody(path, upstream.status, text), {
		status: upstream.status,
		headers
	});
};

export const config = { path: "/api/*" };
