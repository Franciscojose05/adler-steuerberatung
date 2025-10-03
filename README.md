# Adler Steuerberatung Website

Moderne Website für eine Steuerberatungskanzlei, gebaut mit Astro.js und Tailwind CSS v4.

## 🚀 Projekt starten

1. **Abhängigkeiten installieren**:
   ```bash
   npm install
   ```

2. **Entwicklungsserver starten**:
   ```bash
   npm run dev
   ```

3. **Website öffnen**:
   - Website: http://localhost:4321

## ✨ Features

- ✅ **Astro.js** - Modernes Static Site Framework
- ✅ **Tailwind CSS v4** - Utility-first CSS Framework
- ✅ **Tailwind Plus Elements** - Interaktive UI-Komponenten
- ✅ **Responsive Design** - Mobile-first Ansatz
- ✅ **Scroll-Animationen** - Sanfte Animationen beim Scrollen
- ✅ **Custom Brand Colors** - Lebendiges Türkis-Teal Design
- ✅ **Team-Sektion** - Mit echten Fotos und Social Media Links
- ✅ **Blog-Bereich** - Mit Hover-Effekten
- ✅ **CTA mit Pulse-Animation** - Für bessere Conversion

## 📁 Projektstruktur

```
/
├── public/
│   └── images/           # Bilder (Team-Fotos, etc.)
├── src/
│   ├── components/
│   │   ├── Hero.astro          # Hero-Section mit Navigation
│   │   ├── Features.astro      # Feature-Übersicht
│   │   ├── Blog.astro          # Blog-Posts
│   │   ├── Team.astro          # Team-Mitglieder
│   │   ├── CTA.astro           # Call-to-Action
│   │   ├── Testimonials.astro  # Kundenstimmen
│   │   └── Footer.astro        # Footer
│   ├── layouts/
│   │   └── Layout.astro        # Basis-Layout
│   ├── pages/
│   │   └── index.astro         # Startseite
│   └── styles/
│       └── app.css             # Globale Styles & Animationen
└── package.json
```

## 🎨 Anpassungen

### Farben ändern
Die Brand-Farben werden in `src/styles/app.css` definiert:
```css
@theme {
  --color-indigo-400: #2dd4bf;  /* Primärfarbe */
  --color-indigo-500: #14b8a6;
  /* ... weitere Abstufungen */
}
```

### Team-Mitglieder aktualisieren
Bilder in `public/images/team/` austauschen und Namen in `src/components/Team.astro` anpassen.

### Animationen anpassen
Animation-Timing und Effekte in `src/styles/app.css` ändern.

## 🎬 Animationen

- **Hero**: Wort-für-Wort Animation mit nachfolgendem Fade-in
- **Features**: Staggered Fade-in Effekt
- **Blog**: Scroll-basierte Animationen mit Hover-Lift
- **CTA**: Pulsierender Button (2x beim Scrollen in Viewport)

## 📦 Produktion

1. Website builden:
   ```bash
   npm run build
   ```

2. Build testen:
   ```bash
   npm run preview
   ```

3. Deploy auf Static Host (Netlify, Vercel, etc.)

## 🧞 Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Abhängigkeiten installieren                 |
| `npm run dev`     | Dev-Server starten auf `localhost:4321`     |
| `npm run build`   | Production Build in `./dist/`               |
| `npm run preview` | Build lokal testen                          |

## 🛠 Technologien

- [Astro](https://astro.build)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Tailwind Plus Elements](https://tailwindcss.com/plus)
- TypeScript
