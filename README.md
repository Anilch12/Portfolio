# Anil Ch — Portfolio

A responsive frontend developer portfolio built with React, Vite, Lucide icons, and custom CSS. Content is based on the supplied frontend résumé.

## Run locally

```bash
npm install
npm run dev
```

On Windows PowerShell, use `npm.cmd` if the system blocks the `npm.ps1` script.

```bash
npm run build
npm run preview
```

## Content and assets

- `src/data/portfolio.json`: profile, navigation, project contributions, skills, experience, education, and contact copy.
- `src/App.jsx`: page components, illustrative project previews, accessible project dialogs, and contact actions.
- `src/styles.css`: responsive layout, typography, colors, and animation.
- `public/Anil_Ch_Resume.pdf`: the supplied frontend résumé, served by the download buttons.
- `public/assets/anil-ch.jpg`: profile photograph.

The project previews are original interface concepts, not client screenshots. Project dialogs describe contributions supported by the résumé. Contact links open the visitor's email application; the copy button copies the email address.

## Motion

The site includes staggered entrance animations, section reveals, pointer-responsive portrait tilt, floating technology badges, animated chart lines, project preview transitions, and a scrolling technology strip. The header's pause button saves the visitor's motion preference. The operating system's reduced-motion setting is respected by default.

Scroll progress uses [CSS scroll-driven animation](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines), with a JavaScript fallback for browsers without support. Touch devices retain standard scrolling and interaction.
