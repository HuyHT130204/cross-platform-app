# My App — Cross‑platform Tasks (Next.js + Ionic + Capacitor)

Modern, mobile‑first task manager built with Next.js (App Router) and Ionic UI, packaged to native using Capacitor. Tasks are stored locally on device via Capacitor Preferences for instant offline access.

## Features
- Mobile‑first, responsive UI optimized for small screens
- Ionic components: segment filters, reorderable task list, slide actions
- Local persistence via Capacitor Preferences (no backend required)
- Modular UI components (`HeaderBar`, `ProjectCarousel`, `ProgressSection`, `TasksSection`, `BottomNav`)
- Add Task modal with category chips, time/date inputs
- Safe‑area aware layouts for iOS/Android

## Tech Stack
- Next.js 14 (App Router) with React
- Ionic React for UI
- Capacitor 6 for native runtime and storage (`@capacitor/preferences`)
- TypeScript

## Getting Started

Prerequisites:
- Node.js 18+ and pnpm/npm/yarn
- Android Studio (for Android) / Xcode (for iOS) if building native

Install dependencies:
```bash
pnpm install
# or
npm install
```

Run the web app (development):
```bash
pnpm dev
# or
npm run dev
```
Open the URL printed in the console.

## Project Scripts
Common scripts (adjust for your package manager):
```bash
# Dev server
npm run dev

# Lint
npm run lint
```

## Folder Structure
```
src/
  app/
    layout.tsx        # App shell, fonts and global styles
    page.tsx          # Home screen (uses modular components below)
    globals.css       # Theme variables + Ionic overrides
  components/
    HeaderBar.tsx
    ProjectCarousel.tsx
    ProgressSection.tsx
    TasksSection.tsx
    TaskCard.tsx
    AddTaskModal.tsx
  hooks/
    useTaskStorage.ts # Capacitor Preferences storage + demo seed
capacitor.config.ts   # Capacitor project config
```

## Development Notes
- The UI respects iOS safe areas for FAB and bottom tab bar.
- `useTaskStorage` seeds demo tasks on first launch for a nice first‑run experience.
- Filtering is handled in `page.tsx` and passed to `TasksSection`.

## Building Native Apps (Capacitor)

1) Build the web assets:
```bash
npm run build
```

2) Sync to native projects:
```bash
npx cap sync
```

3) Open the native IDE:
```bash
# Android
npx cap open android

# iOS (on macOS)
npx cap open ios
```

4) Run on device/emulator from Android Studio or Xcode.

Notes:
- If you change `capacitor.config.ts` or add plugins, re‑run `npx cap sync`.
- For production, set proper app id/name in `capacitor.config.ts` and native manifests.

## Web Build
```bash
npm run build
npm run start
```
This creates an optimized Next.js production build and serves it.

## Styling & Theming
- Global CSS in `src/app/globals.css` defines:
  - Theme variables (brand colors, shadows, card background)
  - Ionic overrides (header/toolbars, tab bar)
  - Mobile responsive rules and animations
- Components rely on semantic class names (`project-card`, `task-row`, etc.) for clarity.

## Accessibility
- Icons include accessible labels where appropriate
- Segment controls are keyboard‑navigable
- Color contrast designed for legibility on mobile

## Troubleshooting
- After updating Ionic/Capacitor packages, always run `npx cap sync`.
- Android build issues:
  - Ensure Android Studio has the required SDK platforms installed.
  - If Gradle cache issues occur, try “Invalidate Caches/Restart” from Android Studio.
- iOS build issues:
  - Run “Product > Clean Build Folder” in Xcode.
  - Make sure CocoaPods is installed and up to date (`sudo gem install cocoapods`).

## License
This project is provided as‑is for educational and internal use. Add your preferred license here.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
