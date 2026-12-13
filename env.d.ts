/// <reference types="vite/client" />

// this export makes the file a module, so the block below adds to vue-router's types
// instead of replacing the whole package
export {};

declare module "vue-router" {
	interface RouteMeta {
		guestOnly?: boolean;
	}
	interface RouteMeta {
		guestOnly?: boolean;
		requiresAuth?: boolean;
	}
}
