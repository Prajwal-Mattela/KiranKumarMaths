# Kiran Kumar Mathematics

This is a React Single Page Application (SPA) built with Vite, designed for personalized mathematics tutoring.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Copy the example environment file and update as needed.
   ```bash
   cp .env.example .env
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## Production Build

To create a production build:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

## Deployment

This project is optimized for direct deployment to Vercel. Connect the GitHub repository to Vercel, and the framework (Vite) will be automatically detected. The provided `vercel.json` ensures proper routing.
