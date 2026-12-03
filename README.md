# Caddy Companion

Build a mobile-first progressive web application called **CADDY APP**, a premium golf companion designed for digital scorekeeping, hybrid multiplayer golf rounds, personalized golf club recommendations and handicap tracking.

## Technical requirements

Use React, TypeScript, Tailwind CSS, shadcn/ui and Supabase. Use a modular architecture with reusable components, strict TypeScript types and centralized business logic.

The application must be designed primarily for mobile portrait screens, while remaining responsive on tablets and desktops.

Prepare the architecture for future offline functionality, real-time multiplayer synchronization and native mobile packaging.

## Branding

- Application name: CADDY APP
- Tagline: Your scorecard. Your caddie. Your game.
- Primary colour: #12382B
- Secondary green: #347B50
- Accent colour: #C9F36B
- Background cream: #F6F5EF
- Charcoal: #17221D
- Secondary neutral: #D9C9A3
- Typography: Manrope and Inter
- Icons: Lucide
- Design style: premium, modern, minimal golf and sports application.

Use large touch targets, excellent contrast, clean typography, generous spacing and minimal unnecessary animations. Prioritize outdoor readability.

## Main navigation

Create a fixed mobile bottom navigation containing five tabs:

1. Home
2. Play
3. Caddie
4. Stats
5. Profile

Create a responsive desktop navigation equivalent.

## Authentication

Implement Supabase authentication with email registration, login, logout and password recovery.

Create a user profile associated with the authenticated account.

Implement appropriate Row Level Security policies from the beginning.

## Onboarding

Create a short onboarding flow that collects:

- Display name
- Optional profile picture
- Golf experience level
- Preferred distance units, defaulting to metres
- Existing handicap, with an Unknown option
- Optional golf bag configuration

Allow optional steps to be skipped.

## Home dashboard

Create a premium mobile dashboard containing:

- User greeting
- Start New Round button
- Join Round button
- Resume Round button when an active round exists
- Current handicap overview
- Personal best score
- Rounds played
- Recent rounds
- Quick access to the Smart Caddie

Use meaningful empty states for new users. Do not display fabricated personal statistics as real user data.

## Database foundation

Create the initial profiles and user_settings tables with UUID identifiers, appropriate foreign keys, timestamps and Row Level Security.

Prepare typed interfaces and migration planning for courses, course tees, course holes, rounds, round players, hole scores, golf clubs, shot logs and handicap records.

Do not create incomplete or insecure multiplayer functionality during this phase.

## Implementation scope

This is Phase 1 of a larger application.

Focus exclusively on the design system, authentication, onboarding, navigation, user profiles, settings and home dashboard.

Create clearly labelled empty states for future modules. Do not pretend that unfinished functionality is operational.

Ensure all implemented buttons and navigation elements work correctly.

Before completing this phase, verify responsive layouts, authentication flows, database permissions and error handling.

Provide a summary of implemented functionality, database migrations, remaining limitations and recommended next steps.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5cf7e303-2e6f-486a-91b8-02969c532ee7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
