# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Embedding the toolkit

For a Wix HTML embed with a fixed height, set the iframe source to
`https://wuyu-exe.github.io/cba-dashboard-final/?embed=viewport`. Give the Wix
element a height in its mobile layout and set the iframe's width and height to
100%. Visitors scroll inside the iframe.

Use `?embed` for an integration that listens for the `cba-toolkit:height` message
and sizes the iframe to the whole page. Both URLs use the compact Browse menu
on narrow or short screens.
