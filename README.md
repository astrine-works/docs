# astrine docs

The source of [docs.astrine.works](https://docs.astrine.works), built with [VitePress](https://vitepress.dev).

The pages live in each project's `docs/` folder: [dynamo](https://github.com/astrine-works/dynamo/tree/master/docs) and [abhi](https://github.com/astrine-works/abhi/tree/master/docs). Edit them there. This repo only holds the site around them.

```sh
npm install
npm run build             # clones both projects' docs, then builds into .vitepress/dist
npx vitepress preview     # serve the build
```

A new docs page needs a sidebar entry in `.vitepress/config.mjs`.
