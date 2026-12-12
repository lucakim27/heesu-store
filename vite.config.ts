import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";

const REFRESH_COOKIE_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

const extendRefreshCookie = (cookie: string): string => {
  const expiresAt = new Date(
    Date.now() + REFRESH_COOKIE_MAX_AGE_SECONDS * 1000,
  ).toUTCString();

  let result = /Max-Age=\d+/i.test(cookie)
    ? cookie.replace(/Max-Age=\d+/i, `Max-Age=${REFRESH_COOKIE_MAX_AGE_SECONDS}`)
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
				expire("refreshToken"),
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
			"@": fileURLToPath(new URL("./source", import.meta.url)),
		},
	},
	server: {
		proxy: {
			"/api": {
				target: "https://dummyjson.com",
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/api/, ""),
				cookieDomainRewrite: "",
				configure: (proxy) => {
					proxy.on("proxyRes", (proxyRes) => {
						const cookies = proxyRes.headers["set-cookie"];
						if (!cookies) return;

						proxyRes.headers["set-cookie"] = cookies.map(
							(cookie) => cookie.startsWith("refreshToken=") ? extendRefreshCookie(cookie) : cookie
						);
					});
				}
			}
		}
	}
});
