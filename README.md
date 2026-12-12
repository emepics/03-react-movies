# Movie Search

Search TMDB by title. Select a movie to view its overview, release date and rating. Close the dialog with Escape, the backdrop or the close button.

## Implementation

React Form Actions validate the query. Axios cancels superseded requests. React Hot Toast handles empty queries and empty results. A React portal renders details and restores scrolling on cleanup. Built with TypeScript, Vite, modern-normalize and [GoIT CSS Modules](https://github.com/goitacademy/react-movies-styles).

## Setup

1. Use Node.js 22.12+ and run `npm ci`.
2. Set `VITE_TMDB_TOKEN` in an untracked `.env.local` to a TMDB API Read Access Token without the Bearer prefix. Vite embeds client variables in the browser bundle. Never use a private credential here.
3. Run `npm run dev`. For Vercel, configure the same variable before building.
4. Run `npm run lint`, `npm run build` and `npm run preview` to verify the project.

## Credits

[Roman Havryliuk](https://github.com/emepics). This product uses the TMDB API but is not endorsed or certified by TMDB.
