import { sentryVitePlugin } from "@sentry/bundler-plugins/vite";
import { fileURLToPath, URL } from "node:url";
import {
	defineConfig,
	type Plugin,
	type PreviewServer,
	type ViteDevServer,
} from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import {
	expiredCookies,
	rewriteBody,
	rewriteSetCookie,
	shouldRewriteBody,
} from "./server/apiRules";

function addLogout(server: ViteDevServer | PreviewServer) {
	server.middlewares.use("/api/auth/logout", (request, respond) => {
		if (request.method !== "POST") {
			respond.statusCode = 405;
			respond.end();
			return;
		}

		respond.setHeader("Set-Cookie", expiredCookies());
		respond.statusCode = 204;
		respond.end();
	});
}

const localLogout = (): Plugin => ({
	name: "local-logout",
	configureServer: addLogout,
	configurePreviewServer: addLogout,
});

export default defineConfig({
	plugins: [
		vue(),
		vueDevTools(),
		localLogout(),
		sentryVitePlugin({
			org: "heesus-organization",
			project: "heesu-store",
			sourcemaps: {
				// don't leave the maps publicly downloadable
				filesToDeleteAfterUpload: ["./dist/**/*.map"],
			},
		}),
	],
	build: {
		sourcemap: "hidden",
	},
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
				selfHandleResponse: true,
				configure: (proxy) => {
					proxy.on("proxyReq", (proxyReq) => {
						proxyReq.setHeader("accept-encoding", "identity");
					});

					proxy.on("proxyRes", (proxyRes, req, res) => {
						const headers = { ...proxyRes.headers };
						const status = proxyRes.statusCode ?? 500;

						const cookies = headers["set-cookie"];
						if (cookies)
							headers["set-cookie"] =
								cookies.map(rewriteSetCookie);

						const url = req.url ?? "";
						if (!shouldRewriteBody(url)) {
							res.writeHead(status, headers);
							proxyRes.pipe(res);
							return;
						}

						const chunks: Buffer[] = [];
						proxyRes.on("data", (chunk) => chunks.push(chunk));
						proxyRes.on("end", () => {
							const text = Buffer.concat(chunks).toString("utf8");
							const body = Buffer.from(
								rewriteBody(url, status, text),
							);

							delete headers["transfer-encoding"];
							headers["content-length"] = String(body.length);
							res.writeHead(status, headers);
							res.end(body);
						});
					});
				},
			},
		},
	},
});
