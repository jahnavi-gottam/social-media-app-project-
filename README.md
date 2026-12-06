# Social Media App

A responsive React app that displays JSONPlaceholder posts in a card grid and provides a detail page for each post.

## Features

- Home route: `/` displays posts fetched from JSONPlaceholder.
- Detail route: `/item/:id` displays one post's user ID, title, body, and image.
- Redux store with a posts reducer.
- Redux Thunk async action using the browser `fetch()` API.
- Loading spinner, request error message, and retry button.
- Post title/body truncation and a **Read More...** label on cards.
- Responsive dark UI based on the supplied design reference.
- Dynamic image URL: `https://picsum.photos/200?random=${post.id}`.

## Requirements

- Node.js 18 or later
- npm

## Run locally

1. Extract the ZIP file.
2. Open a terminal in the extracted `social-media-app` folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production-ready site is generated in the `dist/` folder.

## Project structure

```text
social-media-app/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── components/
    │   ├── ErrorMessage.jsx
    │   ├── Header.jsx
    │   ├── Loader.jsx
    │   └── PostCard.jsx
    ├── pages/
    │   ├── DetailPage.jsx
    │   ├── HomePage.jsx
    │   └── NotFound.jsx
    └── redux/
        ├── actionTypes.js
        ├── actions/
        │   └── postActions.js
        ├── reducers/
        │   ├── index.js
        │   └── postsReducer.js
        └── store.js
```

## How the data flow works

1. `App.jsx` dispatches `fetchPosts()` when the app loads.
2. The thunk dispatches `FETCH_POSTS_REQUEST`.
3. It fetches the posts, adds an `imgSrc` property to each post, and dispatches `FETCH_POSTS_SUCCESS`.
4. On failure, it dispatches `FETCH_POSTS_FAILURE` with an error message.
5. `HomePage` and `DetailPage` read the posts and request status from Redux using `useSelector`.
6. `PostCard` uses React Router's `Link` to navigate to `/item/:id`.

## Deployment

You can deploy the `dist/` folder to Vercel, Netlify, or another static hosting provider. For single-page app routing, configure the host to rewrite unknown paths to `index.html` so `/item/:id` works on refresh.
