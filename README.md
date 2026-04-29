# PetPortal Wireframe Demo

A plain HTML/CSS/JavaScript portal prototype for pet owners to track vaccinations, play dates, memorable pictures, walk schedules, grooming appointments, and vet appointments.

## Project Purpose

This demo showcases a simple, playful, modern portal flow with local-only mock authentication and onboarding for first-time users.

## Page Map

- `index.html` - Home page and primary entry point
- `pages/registration.html` - New account registration
- `pages/login.html` - Returning user login
- `pages/onboarding.html` - First-time pet questionnaire (user story flow)
- `pages/dashboard.html` - Authenticated summary dashboard
- `pages/pet-profile.html` - Pet profile overview
- `pages/appointments.html` - Vet + grooming appointment tracker
- `pages/walk-schedule.html` - Daily walk planning view
- `pages/play-dates.html` - Play date planning view
- `pages/memories.html` - Milestones and memory gallery
- `pages/account.html` - Account settings and sign-out

## Color Palette (Option C)

Defined as CSS custom properties in `css/styles.css`:

- Background: `#f4fbf8`
- Alt background: `#e9f5ff`
- Primary: `#2f855a`
- Primary strong: `#276749`
- Accent: `#ff9f1c`
- Accent soft: `#ffe1b3`
- Text: `#1f2a37`
- Muted: `#5f6d7a`

## How To Run

1. Open the `portal-demo` folder.
2. Double-click `index.html` (or open `index.html` in any browser).
3. No install step is needed.

## Demo Auth + Data Behavior

- Uses browser `localStorage` only.
- Registration writes to `petPortalUsers` and `petPortalCurrentUser`.
- Onboarding writes pet details to `petPortalPetProfile` and marks onboarding complete.
- Route guard in `js/main.js` redirects unauthenticated users to login for protected pages.

## How To Reset

Delete the `/portal-demo` folder.
