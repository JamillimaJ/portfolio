# JHR Portfolio

A personal portfolio website for Jamil Hasan Rahul, built with Next.js, React, Tailwind CSS, TypeScript, and Framer Motion.

## Overview

This site presents:

- a personal hero section and profile summary
- featured work and production projects
- professional experience
- technical stack
- research highlights
- contact links and footer details

The content is driven from [`lib/data.ts`](./lib/data.ts), so updates to projects, experience, education, and contact info can be made in one place.

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

The app runs on `http://localhost:3384`.

### Build for production

```bash
npm run build
```

### Start production server

```bash
npm run start
```

## Scripts

- `npm run dev` - start the development server on port `3384`
- `npm run build` - create a production build
- `npm run start` - run the production server on port `3384`
- `npm run lint` - run Next.js linting

## Project Structure

- [`app/`](./app) - App Router pages and global styles
- [`components/`](./components) - reusable portfolio sections and UI pieces
- [`lib/data.ts`](./lib/data.ts) - portfolio content and structured data
- [`public/`](./public) - static assets

## Content Notes

- The portfolio data is currently hardcoded in `lib/data.ts`.
- GitHub links in the project data may point to the profile root until individual repo URLs are added.
- The site is designed as a single-page portfolio with scroll-based sections.

## Deployment

This project can be deployed to any platform that supports Next.js. If you are using Vercel, connect the GitHub repository and deploy the `main` branch.

## License

No license file is included. Add one if you want to publish the project under a specific license.
