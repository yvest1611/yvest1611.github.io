# Yves Torres — Web Developer Portfolio

Personal portfolio of Yves Torres, a Bachelor of Science in Computer Science student at City College of Angeles with a strong interest in web development and software development.

**Live website:** [https://yvest1611.github.io](https://yvest1611.github.io)

## Technologies used

- React
- Vite
- JavaScript
- HTML
- CSS

## Portfolio features

- Professional hero and About Me sections
- Organized web development, database, additional knowledge, and tools sections
- Responsive desktop and mobile navigation
- Featured project cards and screenshot galleries
- Detailed project information dialogs
- Education and resume sections
- Email and GitHub contact links
- Functional EmailJS contact form with validation and spam throttling
- GitHub Pages-compatible asset and resume paths

## Featured projects

### Dispensing Room Equipment Management System

A web-based equipment management system covering equipment borrowing, releasing, returns, inventory, replacement monitoring, budget forecasting, and database backup and restore.

### Param Equipment Borrowing System

A mobile equipment borrowing application built with React Native and Expo. It includes equipment requests, released equipment monitoring, return schedules, replacement records, borrowing history, and account settings.

## Installation

Requirements:

- Node.js 22 or later
- npm

```sh
npm ci
```

## Development

Start the local development server:

```sh
npm run dev
```

## Production build

Create an optimized production build:

```sh
npm run build
```

Preview the production build locally:

```sh
npm run preview
```

## Linting

```sh
npm run lint
```

## GitHub Pages deployment

This repository uses GitHub Actions to build and deploy the `dist` directory.

1. Open the repository settings and select **Pages**.
2. Set the build and deployment source to **GitHub Actions**.
3. Push changes to the `main` branch, or run **Deploy portfolio to GitHub Pages** manually from the Actions tab.

The configured workflow is located at `.github/workflows/deploy.yml`.

## Updating portfolio content

Edit `src/data/portfolio.js` to update skills, projects, project technologies, repository URLs, and demo URLs.

Repository and live demo buttons remain hidden until real URLs are provided.

Replace `public/Yves-Torres-Resume.pdf` with your own resume PDF.

## Configure the contact form

The contact form uses the official EmailJS browser SDK. It will not claim to send messages until the EmailJS credentials are configured.

1. Create a free EmailJS account and add an email service.
2. Configure the email template with these exact settings:
   - **From Name:** `{{from_name}}`
   - **Reply To:** `{{reply_to}}`
   - **To Email:** `yvest1611@gmail.com`
   - Template variables: `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, and `{{message}}`
3. Copy `.env.example` to `.env.local` and add the service ID, template ID, and public key.

For a local preview:

```sh
npm run dev
```

For GitHub Pages, the public EmailJS values are supplied as build environment variables in `.github/workflows/deploy.yml`. They are browser configuration values and are not private secrets.

The public key is designed for browser use. Do not place a private EmailJS API secret or account credential in `VITE_` variables or source files.
