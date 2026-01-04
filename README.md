# Auth Microservice UI

A production-ready frontend UI for the generic Auth Microservice, built with Astro, React, TailwindCSS, and ShadCN UI.

## Features

- **Authentication**: Login, Register, Logout, Session Persistence.
- **RBAC**: Role and Permission based access control (`ProtectedRoute` component).
- **Theming**: Dark, Light, Violet, Emerald themes with instant switching.
- **Form Validation**: Clean forms with error handling.
- **Apollo Client**: GraphQL integration with automatic token injection and refresh support.

## Project Structure

- `src/layouts`: Astro layouts (Auth, Public).
- `src/pages`: Astro pages (login, register, dashboard).
- `src/components/pages`: React "Page Islands" wrapping logic.
- `src/context`: React Contexts (Auth, Theme).
- `src/lib`: Utilities (Apollo, RBAC, Env).
- `src/styles`: Tailwind layers and Theme definitions.

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Setup**:
   Copy `.env.example` to `.env` and set your GraphQL endpoint.
   ```bash
   cp .env.example .env
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

## Theme System

Themes are defined in `src/styles/themes/` using CSS variables. 
The `ThemeProvider` (src/context/ThemeContext.tsx) manages the active theme class on the `<html>` element.

## Auth Flow

- **Login**: `useAuth().login()` triggers GraphQL mutation. Access Token stored in memory (Apollo Var/Context).
- **Refresh**: Apollo Client `onError` link intercepts 401s and attempts to refresh via `refreshToken` mutation (which relies on HttpOnly cookies).
- **RBAC**: `ProtectedRoute` checks `user.roles` or `user.permissions`.

## ShadCN UI

Components are manually integrated or can be added via `npx shadcn@latest add [component]`.
Core primitives (Button, Input, Card, Label) are implemented in `src/components/ui`.
