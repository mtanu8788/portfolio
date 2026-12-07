# 🍑 Peach Portfolio

A warm, friendly, animated developer portfolio, built with React, GSAP and lots of little details.
Free to use: fork it, edit **one file**, swap in your photos, and ship it.

Made by **[Tanuja Mane](https://github.com/Tanuja-Mane)**.

## ✨ Highlights

- **Hero:** a portrait-led introduction with a responsive layout.
- **About:** a photo stack you can click through, with one role per photo.
- **Work:** project cards that start scattered and tidy themselves up as you scroll.
- **Journey:** a scrapbook map with taped polaroids and a road that draws itself while your avatar travels along it.
- **Toolbox:** a sticker sheet of skills you can drag around, plus a Shuffle button.
- **Milestones:** a certificate wall with issuer logos, and big numbers that roll into place.
- **Contact:** a coral card with a cut-out "say hi" sticker.
- Soft curved section edges, smooth scrolling (Lenis), and a responsive layout for phones.

## 🛠 Tech stack

React 19 · Vite · GSAP (ScrollTrigger, SplitText, Draggable) · Lenis · Bricolage Grotesque, DM Sans and Caveat fonts

## 🚀 Getting started

```bash
git clone <repository-url>
cd Peach-Portfolio
npm install
npm run dev        # http://localhost:5173
```

Build for production:

```bash
npm run build      # outputs to dist/
npm run preview    # preview the build locally
```

## 🎨 Make it yours

| What to change | Where |
|---|---|
| Name, intro, links, projects, journey, skills, certificates, numbers | `src/data.js` |
| Colours and fonts | the `:root` variables at the top of `src/styles/global.css` |
| Profile and hero portrait | `public/img/faces/portfolio.jpeg` and `profile.avatar` in `src/data.js` |
| Photo-stack and polaroid photos (4:5 portraits) | `public/img/photos/` |
| Page title and description | `index.html` |

**Palette:** `#FFF9F5` background · `#30221F` text · `#FF8066` coral · `#FFE5D9` peach

> 🔒 Keep personal details such as your phone number out of `data.js`. This site is public.

## 🌐 Deploy

Works on any static host:

- **Vercel / Netlify:** import the repo. Framework: Vite · Build command: `npm run build` · Output folder: `dist`
- **GitHub Pages:** run `npm run build` and publish the `dist` folder. Paths are relative, so it works under `/repo-name/` too.

## 📄 License

MIT for the code. The photos in `public/img` belong to the author, so **please replace them with your own**.
Brand logos come from [Simple Icons](https://simpleicons.org) (CC0).
