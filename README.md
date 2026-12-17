# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Run locally

Requires Node.js and npm.

```sh
npm ci
npm run dev
```

Create and verify the production site locally:

```sh
npm run build
npm run preview
```

## Update portfolio content

- Edit `src/data/portfolio.js` to update the project descriptions, technologies, repository URLs, demo URLs, skills, or contact links.
- Project `repository`, `demo`, and `technologies` values are intentionally empty until the actual details are available.
- Add an email address or LinkedIn profile URL to `profileLinks` in `src/data/portfolio.js` to show those contact links. They are omitted until supplied.
- The GitHub profile link is based on this repository's configured owner.

## Deploy to GitHub Pages

Vite is configured with the `/` base path for `https://yvest1611.github.io/`. The GitHub Actions workflow at `.github/workflows/deploy.yml` builds and deploys the site automatically when changes are pushed to `main`.

1. In the repository settings, open **Pages** and set the build and deployment source to **GitHub Actions**.
2. Push committed changes to `main`, or start the **Deploy portfolio to GitHub Pages** workflow manually from the **Actions** tab:

   ```sh
   git push origin main
   ```
3. Once the workflow succeeds, the site is available at [https://yvest1611.github.io/](https://yvest1611.github.io/).
