# Ali AlKarrar Darwish — Portfolio

A dark, glassmorphic single-page portfolio built with Bootstrap 5, AOS (scroll animations), and Typed.js.

## Folder structure

```
portfolio/
├── index.html
├── css/
│   ├── style.css        # base styles, layout, components, animations
│   └── responsive.css   # media queries
├── js/
│   ├── script.js        # loader, nav, scroll progress, stats, form, etc.
│   ├── typing.js         # Typed.js hero text rotation
│   └── particles.js      # background canvas particle effect
├── images/
│   ├── profile.jpg       # hero photo (add your own)
│   ├── project1.png      # Web-Based Management System screenshot
│   ├── project2.png      # Personal Portfolio screenshot
│   └── project3.png      # Weather App screenshot
├── assets/
│   └── cv.pdf            # your downloadable CV
├── README.md
└── favicon.ico
```

## Setup

1. **Add your images** — drop `profile.jpg`, `project1.png`, `project2.png`, and
   `project3.png` into `images/`. Until you do, the page automatically falls back
   to generated placeholder graphics so nothing looks broken.
2. **Add your CV** — save your résumé as `assets/cv.pdf`. The "Download CV" button
   checks whether that file exists and shows a friendly reminder if it's missing.
3. **Replace `favicon.ico`** (optional) — a simple placeholder icon is included;
   swap in your own if you'd like.
4. Open `index.html` in a browser, or serve the folder with any static file server.

## Notes

- Two of the five project cards (Student Management System, Inventory System)
  still use hosted `placehold.co` placeholder images — replace their `src`
  attributes in `index.html` once you have real screenshots.
- All third-party libraries (Bootstrap, Bootstrap Icons, AOS, Typed.js, Google
  Fonts) are loaded from CDNs, so an internet connection is required when
  viewing the page.
