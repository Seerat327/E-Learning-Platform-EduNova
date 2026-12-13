# EduNova React

EduNova is a responsive e-learning website built with React and Vite. It carries
the original EduNova design and supplied visual assets into a client-side React
application with React Router navigation.

## Features

- Eight pages: Home, About, Courses, Explore, Explore Courses, Contact, Login
  and Signup.
- Responsive layouts for desktop and mobile.
- Course browsing and enrollment interactions.
- Login, signup and logout flows for the front-end demo.
- Dark mode, FAQs, testimonials and newsletter feedback.
- Contact form validation and submission feedback.
- EduNova logo and course illustrations reused across the site.
- Vercel configuration with a single-page-app rewrite for direct route loads
  and refreshes.

## Technologies

- React 19 and React DOM
- React Router 7
- Vite 8
- JavaScript and CSS
- ESLint

## Run locally

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

```sh
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Routes

| Page | Path |
| --- | --- |
| Home | `/` |
| About | `/about` |
| Courses | `/courses` |
| Explore | `/explore` |
| Explore Courses | `/explore-courses` |
| Contact | `/contact` |
| Login | `/login` |
| Signup | `/signup` |

## Demo data and authentication

Authentication, enrollment, newsletter feedback and contact submissions use
browser storage for this front-end demo. They are not connected to a backend
service and should not be used to store real credentials or personal data.

## Deployment

The project is configured for Vercel. Its `vercel.json` uses `dist/` as the
build output and rewrites client-side routes to the Vite entry point.
