# Shubham Kumar - Developer Portfolio

A premium, responsive personal portfolio for Shubham Kumar, built with React and Vite.

## Features

- Responsive dark-themed interface for desktop, tablet, and mobile
- Sticky navigation with a mobile hamburger menu
- Animated hero section with rotating role titles
- About, skills, projects, education, coding profiles, contact, and footer sections
- Project cards with technology badges and external links
- Profile photo fallback using the initials `SK`
- Resume download support with a missing-file fallback
- Frontend-only contact form that opens a prefilled email draft
- Accessible labels, focus states, keyboard navigation, and reduced-motion support

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Framer Motion
- Lucide React

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown by Vite, normally `http://localhost:5173`.

## Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Customization

### Personal details

Edit names, roles, availability status, email address, social profiles, resume path, skills, and projects in:

```text
src/data/portfolioData.js
```

### Project links

Update the `github` and `live` fields for each project in `src/data/portfolioData.js`.

An empty `github` or `live` value displays a disabled “coming soon” button instead of a broken or invented link.

### Profile photo

Place your real profile photo at:

```text
public/images/profile.jpg
```

If the file is missing, the website displays a clean `SK` placeholder automatically.

### Resume

Place your resume PDF at:

```text
public/resume.pdf
```

The navbar and hero resume buttons use this file.

### Email address

Replace the placeholder email in `src/data/portfolioData.js`:

```js
email: 'shubham@example.com',
```

The contact form only opens the visitor's email application; it does not send or store form submissions.

## Project Structure

```text
public/
  images/
src/
  components/
  data/
    portfolioData.js
  App.jsx
  index.css
  main.jsx
README.md
index.html
package.json
vite.config.js
```

## Deployment to Vercel

1. Push the project to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the framework preset as Vite.
4. Use `npm run build` as the build command.
5. Use `dist` as the output directory.
6. Deploy the project.

## My Portfoilo
Live Demo : https://stellular-haupia-5958df.netlify.app

## Deployment to Netlify

The included `netlify.toml` sets the build command to `npm run build` and the publish directory to `dist`.
Connect the repository to Netlify and deploy with those settings. Keep `public/images/profile.jpg`
and `public/resume.pdf` in the repository so Vite copies them into the deployed site.
