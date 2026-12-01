# React version

This is the website as a plain React project: one component per page in
`src/pages/`, each with its own stylesheet, the shared fonts and document
styles in `src/global.css`, and images and fonts in `public/assets/`.

    npm install
    npm run dev      # local preview
    npm run build    # production build in dist/

It is generated from the exported site in `site/` by `tools/react.mjs` and
overwritten on every sync until you decide to take it over by hand.
