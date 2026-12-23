# StreamVerse

A movie streaming website built with Next.js, Firebase and Tailwind CSS.

Live: <https://web-platform-xi-inky.vercel.app>

- Browse videos by category and play them
- Search movies and series through the [OMDb API](https://www.omdbapi.com/)
- Accounts, a watchlist and publishing your own videos (Firebase)

The built-in catalogue uses made-up titles and open sample videos.

## Run locally

You need Node.js.

```bash
npm install
npm run dev        # http://localhost:9002
```

Search needs an OMDb key: put `OMDB_API_KEY=...` in `.env.local`. `src/ai/` holds a Gemini recommendation flow (Genkit) that the
pages do not use yet.

Made by [Zohaib](https://github.com/Zohaib8090). Suggestions and pull requests are welcome.

## License

Copyright (c) 2025-2026 Zohaib Baig. Released under the [MIT No-AI License](LICENSE): the MIT terms plus one restriction.
You may use, copy, change and share this project, but you may not train AI models on it or feed its code to AI tools.
Because of that restriction it is not the standard MIT License and not open source by the usual definition.
