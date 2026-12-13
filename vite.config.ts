import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";

const REFRESH_COOKIE_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

const TOKEN_BODY_PATH = /\/auth\/(login|refresh)(\?|$)/;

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

type JsonObject = Record<string, unknown>;

const pickFields = (source: unknown, fields: string[]): JsonObject => {
	const object: JsonObject =
		typeof source === "object" && source !== null ? (source as JsonObject) : {};

	return Object.fromEntries(
		fields
			.filter((field) => field in object)
			.map((field) => [field, object[field]])
	);
};

const pickUserFields = (user: JsonObject): JsonObject => ({
	...pickFields(user, USER_FIELDS),
	address: pickFields(user.address, USER_ADDRESS_FIELDS),
	company: pickFields(user.company, USER_COMPANY_FIELDS)
});

const extendRefreshCookie = (cookie: string): string => {
	const expiresAt = new Date(
		Date.now() + REFRESH_COOKIE_MAX_AGE_SECONDS * 1000
	).toUTCString();

	let result = /Max-Age=\d+/i.test(cookie)
		? cookie.replace(
				/Max-Age=\d+/i,
				`Max-Age=${REFRESH_COOKIE_MAX_AGE_SECONDS}`
			)
		: `${cookie}; Max-Age=${REFRESH_COOKIE_MAX_AGE_SECONDS}`;

	result = result.replace(/Expires=[^;]+/i, `Expires=${expiresAt}`);
	return result;
};

const devLogout = (): Plugin => ({
	name: "dev-logout",
	configureServer(server) {
		server.middlewares.use("/api/auth/logout", (request, respond) => {
			if (request.method !== "POST") {
				respond.statusCode = 405;
				respond.end();
				return;
			}

			function expire(name: string) {
				return `${name}=; Path=/; Max-Age=0; HttpOnly; Secure`;
			}

			respond.setHeader("Set-Cookie", [
				expire("accessToken"),
				expire("refreshToken")
			]);

			respond.statusCode = 204;
			respond.end();
		});
	},
});

export default defineConfig({
	plugins: [vue(), vueDevTools(), devLogout()],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./source", import.meta.url))
		}
	},
	server: {
		proxy: {
			"/api": {
				target: "https://dummyjson.com",
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/api/, ""),
				selfHandleResponse: true,
				configure: (proxy) => {
					proxy.on("proxyReq", (proxyReq) => {
						proxyReq.setHeader("accept-encoding", "identity");
					});

					proxy.on("proxyRes", (proxyRes, req, res) => {
						const headers = { ...proxyRes.headers };

						const cookies = headers["set-cookie"];
						if (cookies) {
							headers["set-cookie"] = cookies.map((cookie) => {
								const noDomain = cookie.replace(
									/;\s*Domain=[^;]+/i,
									"",
								);
								return noDomain.startsWith("refreshToken=")
									? extendRefreshCookie(noDomain)
									: noDomain;
							});
						}

						const url = req.url ?? "";
						const isTokenBody = TOKEN_BODY_PATH.test(url);
						const isUserBody = USER_BODY_PATH.test(url);
						if (!isTokenBody && !isUserBody) {
							res.writeHead(proxyRes.statusCode ?? 500, headers);
							proxyRes.pipe(res);
							return;
						}

						const chunks: Buffer[] = [];
						proxyRes.on("data", (chunk) => chunks.push(chunk));
						proxyRes.on("end", () => {
							let body = Buffer.concat(chunks);
							const status = proxyRes.statusCode ?? 500;
							try {
								let json = JSON.parse(body.toString("utf8"));
								if (isTokenBody) {
									delete json.accessToken;
									delete json.refreshToken;
									delete json.token;
								}

								if (isUserBody && status >= 200 && status < 300) {
									json = pickUserFields(json);
								}
								body = Buffer.from(JSON.stringify(json));
							} catch {

							}
							delete headers["transfer-encoding"];
							headers["content-length"] = String(body.length);
							res.writeHead(proxyRes.statusCode ?? 500, headers);
							res.end(body);
						});
					});
				}
			}
		}
	}
});
