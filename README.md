# heesu-store

An online store built with Vue 3 and TypeScript to practice frontend best practices. Browse products, manage a cart and sign in, in English or Korean, using data from the DummyJSON API.

Live demo: https://heesu-store.netlify.app

## table of contents

- [tech stack](#tech-stack)
- [getting started](#getting-started)
- [project structure](#project-structure)
- [component design](#component-design)
- [state management](#state-management)
- [composables](#composables)
- [api](#api)
- [frontend learning checklist](#frontend-learning-checklist)

## tech stack

| Tool | Used for |
|---|---|
| `Vue 3` + `TypeScript` | UI and type safety |
| `Vite` | Development server and build |
| `Vue Router` | Routing |
| `Vuex` | State management |
| `SCSS` | Styling |
| `i18next` | English and Korean translations |
| `Vitest` | Testing |
| `ESLint` + `Prettier` | Linting and formatting |
| `Sentry` | Error monitoring |
| `Netlify` | Hosting |

## getting started

Node 22

```sh
nvm install
nvm use
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Serve the production build locally |
| `npm run test` | Run tests in watch mode |
| `npm run lint` | Lint the source code |
| `npm run type-check` | Check TypeScript types |

### environment variables (optional)

| Key | File | Purpose |
|---|---|---|
| `VITE_SENTRY_DSN` | `.env.local` | Sends production errors to Sentry |
| `SENTRY_AUTH_TOKEN` | `.env.sentry-build-plugin` | Uploads source maps during build |


## project structure

| Folder | Contents |
|---|---|
| `components` | Atoms, molecules and organisms |
| `composables` | Reusable composition functions |
| `directives` | Custom directives |
| `services` | API requests |
| `store` | Vuex modules |
| `views` | Route pages |
| `locales` | Translation files |
| `router` | Routes and navigation guards |
| `plugin` | Vue plugins |
| `constants` | Shared constant values |
| `data` | Static content |
| `types` | TypeScript types |
| `utils` | Helper functions |
| `scss` | Global styles, variables and mixins |
| `__test__` | Tests |

## component design

### app

- `App.vue`
    - `header`
        - `logo`
        - `navigation-link`
        - `hamburger-menu`
            - `fullscreen-menu`
                - `navigation-link`
                - `user-menu`
        - `user-menu`
            - `navigation-link`
    - router view
    - `footer`
        - `language-menu`
    - `toast`

### views

- `home.vue`
    - `product-toolbar`
        - `sort-select`
        - `search-field`
            - `search-input`
        - `category-filter`
    - `status-panel`
    - `product-grid`
        - `product-card`
            - `quantity-selector`
    - `pagination`

- `product.vue`
    - `path-link`
    - `product-header`
    - `image-gallery`
    - `section-label`
    - `accordion`
    - `price-display`
    - `info-card`
        - `section-label`
    - `review-list`
        - `section-label`
        - `review-item`
    - `similar-products`
        - `section-label`
        - `status-panel`
        - `product-grid`
            - `product-card`
    - `status-panel`

- `cart.vue`

- `about.vue`
    - `section-label`
    - `index-code`
    - `contact-modal`
        - `form-field`
            - `input-label`

- `profile.vue`
    - `status-panel`
    - `info-card`
        - `section-label`

- `sign-in.vue`
    - `form-field`
        - `input-label`
    - `status-panel`
    - `demo-account-list`
        - `section-label`

## state management

| Module | State | Changed by | Read by |
|---|---|---|---|
| `auth` | `user`, `isSigningIn`, `errorMessage`, `isAuthInitialized` | `main.ts`, `sign-in`, `user-menu` | router guard, `sign-in`, `user-menu`, `profile` |
| `cart` | `items` | `product-grid` | `product-grid`, `header`, `cart` |

## composables

| File | Purpose |
|---|---|
| `useProductsQuery` | Search, category, sort and page in the URL |
| `useProductList` | Loads products and categories |
| `useDebouncedInput` | Delays search input |
| `useFocusTrap` | Keeps focus in menus and modals |
| `useToast` | Shows toast messages |

## api

### productService

| Function | Request |
|---|---|
| `getProducts` | `GET /api/products?limit&skip&select&sortBy&order` |
| `getProducts` | `GET /api/products/category/:category?limit&skip&select&sortBy&order` |
| `getProducts` | `GET /api/products/search?q&limit&skip&select&sortBy&order` |
| `getCategories` | `GET /api/products/categories` |
| `getProductById` | `GET /api/products/:id` |
| `getProductsByCategory` | `GET /api/products/category/:category` |

### authService

| Function | Request | Body |
|---|---|---|
| `login` | `POST /api/auth/login` | `username`, `password`, `expiresInMins` |
| `refresh` | `POST /api/auth/refresh` | `expiresInMins` |
| `logout` | `POST /api/auth/logout` | none |


### userService

| Function | Request |
|---|---|
| `getCurrentUser` | `GET /api/auth/me` |
| `getDemoAccounts` | `GET /api/users?limit&select` |

## frontend learning checklist

### html

| Topic | Details |
|---|---|
| `semantic tags` | using correct tags |
| `accessibility` | aria attributes, keyboard navigation, alt text |
| `search engine optimization` | title, meta description, headings |
| `forms` | label, input types, validation |

### style

| Topic | Details |
|---|---|
| `css` | flex-box, grid, box-model, media queries |
| `scss` | variables, nested rules, mixins |

### vue framework

| Topic | Details |
|---|---|
| `component architecture` | atomic design |
| `component communication` | emit, props, slots, mitt |
| `directives` | template directives, custom directives |
| `state management` | vuex store |
| `router` | route params, lazy loading, nested routes, navigation guards |
| `composition api` | composables, lifecycle hooks, dependency injection (provide, inject), reactivity (ref, reactive, computed properties, watchers) |

### javascript

| Topic | Details |
|---|---|
| `DOM events` | click, input, keydown, submit, blur |
| `event loop` | synchronous code -> microtasks -> tasks |
| `type safety` | typescript |
| `functional/immutable programming` | higher-order functions, returning new data instead of mutating |

### networking & security

| Topic | Details |
|---|---|
| `data fetching` | restful apis, websocket |
| `client side storage` | cookie, session, local storage |
| `security` | cors, xss, csrf, auth (jwt, session cookies: httpOnly, secure, samesite) |
| `error handling` | try/catch, error messages with retry, Sentry |

### testing

| Topic | Details |
|---|---|
| `unit & component testing` | vitest |
| `end-to-end testing` | Playwright |

### tooling

| Topic | Details |
|---|---|
| `package manager` | npm |
| `bundler` | webpack, vite |
| `linting` | eslint |
| `formatter` | prettier |
| `debugging` | browser devTools, debugger |
| `internationalization` | i18next |
| `error monitoring` | sentry |

### performance optimization

| Topic | Details |
|---|---|
| `critical rendering path` | CSS blocking, image priority |
| `lazy loading` | routes, translations, images, async components |
| `image compression` | WebP, correct sizes |
| `layout stability` | no layout shift |
