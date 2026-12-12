# heesu-store

A store website with DummyJSON API to practice frontend best practice

## Must fix
- Auth only works on the Vite dev server: the /api proxy and the /api/auth/logout route live in vite.config.ts. On any static host, every /api call (products too) gets a 404. In vite preview the proxy works but logout goes to DummyJSON and gets a 401, so sign-out silently fails. Plan a production proxy (Netlify/Vercel rewrite, nginx, or a small server) and a real logout. (vite.config.ts)

- Sign-out lies when it fails: logout clears the user even if the request failed (authService.logout doesn’t even check response.ok). The cookies stay, so a reload signs the user back in. Show an error, or at least tell them. (auth.ts logout, authService.ts)


## Security / tokens
- HttpOnly cookies are the right idea, but the tokens still reach JavaScript: /auth/login and /auth/refresh return both tokens in the JSON body. Any script on the page, including the third-party chat widget loaded in App.vue, can POST /api/auth/refresh and read fresh tokens. HttpOnly only stops reading document.cookie. The README claim “javascript cant read them” isn’t fully true.

- Sign-out doesn’t revoke anything: the dev route just expires the cookies in the browser. A refresh token copied before logout still works on DummyJSON (tested: 200 after logout).

- /auth/me returns the full user, including password, SSN, bank card, crypto wallet, IP and MAC address, and all of it goes into Vuex (visible in Vue devtools). The User type even declares password. Map the response to the fields the UI needs (name, image, role, the profile sections). (types/user.ts, userService.ts)

- The session isn’t checked while the app is open: fetchUser only runs at startup (main.ts) and after login. After the cookies expire, the header still shows the user as signed in until a reload.


## Smaller things to fix
- Empty catch {} in sign-in-form.vue onMounted: if the demo accounts fail to load, nothing is shown or logged. Add at least a comment or a fallback. (The empty catch in handleSubmit is fine since the store shows the error, but a short comment saying so would help.)

- The root reset action in store/index.ts is never dispatched. Use it on logout or remove it.

- handleSignOut in user-menu.vue doesn’t await the logout and stays on the current page. Consider waiting for it and sending the user home after sign-out.

- /profile has no route guard (the component handles signed-out users). A requiresAuth meta next to guestOnly would be more consistent.
The demo account list downloads every demo user’s real password (visible in the Network tab) and fills it in on click. Fine for a demo, but label it as demo-only.


## What works well
- Moving tokens out of localStorage into HttpOnly cookies, and using a same-origin proxy to make that work, is the right approach.
isAuthInitialized plus the router waiting for it: no flash of the wrong UI, and guest-only pages redirect correctly.

- Error messages depend on the status (400 = wrong password, anything else = try again).

- A network error at startup doesn’t delete the session (only the in-memory user is cleared).

- Short-lived access token, namespaced typed store, clear README explaining the design.

- Vitest is set up and the first tests pass (normalization); next, add tests for the auth store.

- type-check passes and the build succeeds.


## to-do list
1. rename component names
2. apply atomic design across components
3. implement unittest
4. store cookie for theme preference
5. implement nested routes(maybe for shopping cart, user favorite items page?)


## frontend fundamentals
- html
    - semantic tags
    - aria attributes
    - keyboard navigation
    - search engine optimization

- style
    - css
        - flex-box
        - grid
        - box-model
        - media queries
    - scss
        - variables
        - nested rules
        - mixins

- vue framework
    - atomic design component architecture
    - component communication
        - emit
        - props
        - slots
    - directives
        - template directives
        - custom directives
    - state management
    - router
        - route params
        - lazy loading
        - nested routes
        - navigation guards
    - composition api
        - composables
        - lifecycle hooks
        - dependency injection
            - provide
            - inject
        - reactivity
            - ref
            - reactive
            - computed properties
            - watchers
    - plugins

- javascript
    - event loop
    - type safety with typescript
    - functional/immutable programming

- networking & security
    - data fetching
        - restful apis
        - websocket
    - client side storage
        - cookie
        - session
        - local storage
    - security
        - cors
        - xss
        - csrf
        - auth
            - jwt
            - session cookies
                - httpOnly
                - secure
                - samesite
    - error handling

- testing
    - unit
    - component
    - end-to-end

- tooling
    - package manager
        - npm
    - bundler
        - webpack
        - vite
    - linting
    - formatter
    - debugging
        - browser devtools
        - browser debugger
