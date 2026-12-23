# LUMEN // 80

React version of the [Lumen Eighty](https://templatemo.com/tm-628-lumen-eighty) HTML template by TemplateMo.

Built with Vite, React and React Router.

## Getting started

```bash
npm install
npm run dev
```

`npm run build` outputs the production site to `dist/`.

## Where things are

- `src/pages` - one file per route
- `src/components` - shared pieces (header, footer, product card, etc.)
- `src/data` - product list and navigation links
- `public/images` - all photos

## Notes

- The inquiry form only shows a success message. It needs an API or form service hooked up in `src/pages/Inquire.jsx`.
- Routes like `/catalogue` are handled in the browser, so the host has to serve `index.html` for unknown paths.
