const REFRESH_COOKIE_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

// /auth/login and /auth/refresh: the tokens must only live in the HttpOnly cookies
const TOKEN_BODY_PATH = /\/auth\/(login|refresh)(\?|$)/;
// /auth/me: only send the fields the UI shows (keep in sync with source/utils/userMapper.ts)
const USER_BODY_PATH = /\/auth\/me(\?|$)/;

const USER_FIELDS = [
	"id",
	"firstName",
	"lastName",
	"maidenName",
	"age",
	"gender",
	"email",
	"phone",
	"username",
	"birthDate",
	"image",
	"university",
	"role"
];
const USER_ADDRESS_FIELDS = ["address", "city", "state", "postalCode", "country"];
const USER_COMPANY_FIELDS = ["name", "title", "department"];

const LOGOUT_COOKIE_NAMES = ["accessToken", "refreshToken"];

type JsonObject = Record<string, unknown>;

function pickFields(source: unknown, fields: string[]): JsonObject {
	const object: JsonObject =
		typeof source === "object" && source !== null ? (source as JsonObject) : {};

	return Object.fromEntries(
		fields
			.filter((field) => field in object)
			.map((field) => [field, object[field]])
	);
}

function pickUserFields(user: JsonObject): JsonObject {
	return {
		...pickFields(user, USER_FIELDS),
		address: pickFields(user.address, USER_ADDRESS_FIELDS),
		company: pickFields(user.company, USER_COMPANY_FIELDS)
	};
}

function extendRefreshCookie(cookie: string): string {
	const expiresAt = new Date(
		Date.now() + REFRESH_COOKIE_MAX_AGE_SECONDS * 1000
	).toUTCString();

	const withMaxAge = /Max-Age=\d+/i.test(cookie)
		? cookie.replace(/Max-Age=\d+/i, `Max-Age=${REFRESH_COOKIE_MAX_AGE_SECONDS}`)
		: `${cookie}; Max-Age=${REFRESH_COOKIE_MAX_AGE_SECONDS}`;

	return withMaxAge.replace(/Expires=[^;]+/i, `Expires=${expiresAt}`);
}

export function rewriteSetCookie(cookie: string): string {
	const withoutDomain = cookie.replace(/;\s*Domain=[^;]+/i, "");
	// an empty value means "delete this cookie", so leave its expiry alone
	return /^refreshToken=[^;]/.test(withoutDomain)
		? extendRefreshCookie(withoutDomain)
		: withoutDomain;
}

export function shouldRewriteBody(url: string): boolean {
	return TOKEN_BODY_PATH.test(url) || USER_BODY_PATH.test(url);
}

export function rewriteBody(url: string, status: number, text: string): string {
	try {
		const json = JSON.parse(text);

		if (TOKEN_BODY_PATH.test(url)) {
			delete json.accessToken;
			delete json.refreshToken;
			delete json.token;
		}

		// only a successful response is a user object; errors keep their message
		const isUser = USER_BODY_PATH.test(url) && status >= 200 && status < 300;
		return JSON.stringify(isUser ? pickUserFields(json) : json);
	} catch {
		// not JSON: pass the body through unchanged
		return text;
	}
}

export function expiredCookies(): string[] {
	return LOGOUT_COOKIE_NAMES.map(
		(name) => `${name}=; Path=/; Max-Age=0; HttpOnly; Secure`
	);
}
