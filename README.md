# heesu-store

A store website with DummyJSON API to practice frontend best practice

## Must fix
- The refresh flow can never work: DummyJSON sets the refreshToken cookie with the same Max-Age as the access token (900s with expiresInMins 15). When the access token expires, the refresh cookie is already gone, so /auth/refresh returns 401 “Refresh token required” and the user is signed out 15 minutes after login, whatever they do. The README says the refresh token “lives longer”; that’s only true for the JWT inside it (30 days), not the cookie. (store/modules/auth.ts fetchUser, README)

- Auth only works on the Vite dev server: the /api proxy and the /api/auth/logout route live in vite.config.ts. On any static host, every /api call (products too) gets a 404. In vite preview the proxy works but logout goes to DummyJSON and gets a 401, so sign-out silently fails. Plan a production proxy (Netlify/Vercel rewrite, nginx, or a small server) and a real logout. (vite.config.ts)

- Sign-out lies when it fails: logout clears the user even if the request failed (authService.logout doesn’t even check response.ok). The cookies stay, so a reload signs the user back in. Show an error, or at least tell them. (auth.ts logout, authService.ts)

- Lint is broken: npm run lint fails because there is no ESLint config file in the repo. Add the config, since the eslint and prettier packages are already installed.


## Security / tokens
- HttpOnly cookies are the right idea, but the tokens still reach JavaScript: /auth/login and /auth/refresh return both tokens in the JSON body. Any script on the page, including the third-party chat widget loaded in App.vue, can POST /api/auth/refresh and read fresh tokens. HttpOnly only stops reading document.cookie. The README claim “javascript cant read them” isn’t fully true.

- Sign-out doesn’t revoke anything: the dev route just expires the cookies in the browser. A refresh token copied before logout still works on DummyJSON (tested: 200 after logout).

- /auth/me returns the full user, including password, SSN, bank card, crypto wallet, IP and MAC address, and all of it goes into Vuex (visible in Vue devtools). The User type even declares password. Map the response to the fields the UI needs (name, image, role, the profile sections). (types/user.ts, userService.ts)

- The session isn’t checked while the app is open: fetchUser only runs at startup (main.ts) and after login. After the cookies expire, the header still shows the user as signed in until a reload.


## Smaller things to fix
- authService.login has no credentials: “include” while refresh, logout and /me do. It works only because /api is same-origin. Make them consistent.
Empty catch {} in sign-in-form.vue onMounted: if the demo accounts fail to load, nothing is shown or logged. Add at least a comment or a fallback. (The empty catch in handleSubmit is fine since the store shows the error, but a short comment saying so would help.)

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

1. follow the web-dashboard scss structure
2. implement user authentication with vuex state management in store
3. apply atomic design across components
4. apply lifecycle hooks, composition APIs, template directives and Composables
5. practice git branch out, pull request and merge pr
6. request products & authentication from DummyJSON api
7. implement cookie based authentication
8. implement unittest
9. implement cookie for theme preference

## where are the tokens from the user authentication stored?

- accessToken: short life (15 minutes), proves who the user is. used when asking the api "who am i" (/auth/me)
- refreshToken: lives longer, only used to get a new accessToken (/auth/refresh)
- both tokens are stored in the browser as HttpOnly cookies, set by the DummyJSON api. javascript cant read them so if someone injects a script (XSS) it cant steal the tokens
- vuex only stores the user info & isAuthInitialized (true after the first check is done). our code never touches the tokens!

### why not localStorage?

- any script on the page can read localStorage
- i tested cookies: when the page is on localhost & the api is on DummyJSON.com the browser does not send the cookies (cross-site). on DummyJSON.com itself it works
- so in dev, vite proxies /api to DummyJSON.com (vite.config.ts) and then the cookies work because it is same-site

### Login:

1. user enters id & password and clicks the login button
2. login function (in store/modules/auth.ts) runs which calls login function in authService and then fetchUser
3. authService.login posts to /api/auth/login and the server sends back both tokens as cookies (Set-Cookie)
4. browser saves the cookies. fetchUser calls /api/auth/me and the browser attaches cookie header which contains both tokens for the api request!
5. server reads the accessToken from the cookie and sends back the user. store saves the user so the header shows the avatar

### Refresh the page:

1. main.ts runs fetchUser when the app starts. the store forgot the user because of the refresh but the cookies are still in the browser
2. browser attaches the cookies to /api/auth/me. if the accessToken is still valid the server sends the user back
3. if the server says 401 or 403 which means accessToken is expired
4. authService.refresh posts to /api/auth/refresh. the server reads the refreshToken from the cookie and sets new cookies
5. then we call /api/auth/me again. if this fails too the user stays logged out
6. isAuthInitialized becomes true either way so the ui knows the check is finished

### Logout:

1. user clicks sign out, logout function in the store calls authService.logout
2. DummyJSON does not have a logout endpoint and javascript cant delete HttpOnly cookies, so the vite dev server has its own /api/auth/logout route that expires both cookies (vite.config.ts, dev only)
3. the store clears the user

## practice list

- html
  - semantic tags
  - ARIA attributes
  - keyboard navigation
- css
  - flexbox
  - grid
- scss
  - variables
  - nested rules
  - mixins
- media queries
- component architecture
  - atomic design
  - content projection (slots / children)
  - declarative DOM behaviors (directives / actions)
  - reusable stateful logic (composables / hooks)
  - dependency injection
  - lifecycle management
- reactivity & state Management
  - local reactive state & derived state
  - global store architecture
- client side routing & navigation guards
  - directives
  - slots
- state management
- unit/component testing
- data fetching
- error handling
- type safety
- functional programming
- linting
