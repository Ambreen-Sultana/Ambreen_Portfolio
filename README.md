# Ambreen Sultana — Portfolio

A personal portfolio website built with plain HTML, CSS and JavaScript (no frameworks, no libraries, no install needed).

## How to open it
Double-click `index.html`, or right-click it in VS Code and choose **Open with Live Server**.

## Folder structure
```
My portfolio/
├── index.html            → the page layout (the 9 sections) + the icon set + the pop-up
├── css/style.css         → colours, fonts, layout and animations
├── js/data.js            → ALL your personal information (edit this one!)
├── js/main.js            → reads data.js, builds each section, adds the animations
├── assets/
│   ├── images/           → profile photo (and project screenshots)
│   ├── certificates/     → certificate files (PDF) and pictures (.webp) for the cards
│   └── cv/               → the CV PDF the "Download CV" buttons give
└── My detail/            → your original files (the website never uses these)
```

## How to update your information
Open `js/data.js` and edit the text. Save, then refresh the browser.

| I want to…                     | Do this in `js/data.js`                                         |
|--------------------------------|-----------------------------------------------------------------|
| Show my phone number           | Fill in `phone: ""` (it is hidden on purpose right now)         |
| Add my LinkedIn                | Fill in `linkedin: ""` (an icon appears in Home, Contact, footer) |
| Change the typing text in the hero | Edit the phrases in `typing: [...]`                         |
| Change the 3 big hero lines    | Edit `headline: [...]` (keep them short)                        |
| Change the big About sentence  | Edit `statement: "..."` (it lights up word by word)              |
| Change the footer clock        | Edit `timeZone` / `timeZoneLabel`                               |
| Add a technical skill card     | Add `{ name: "React", icon: "R", type: "Library", usedIn: ["Project name"] },` to `technical` |
| Say where I used a skill       | Add the place to that skill's `usedIn: [...]` list              |
| Add soft skills                | Add to `soft: []`, e.g. `["Teamwork", "Communication"]`         |
| Add a project                  | Copy one `{ ... }` block in `projects`, change the text         |
| Put a project in a filter      | Set its `category: "..."` (filter buttons are made automatically) |
| Add a project screenshot       | Put it in `assets/images/projects/`, set `image: "assets/images/projects/name.webp"` |
| Add more screenshots (gallery) | Add `{ src: "...", caption: "..." }` to the project's `gallery: [...]` (`mobile: true` for phone shots) |
| Show a certificate picture     | Put it in `assets/certificates/`, set `image: "assets/certificates/name.webp"` |
| Add a certificate file         | Put it in `assets/certificates/`, set `file: "assets/certificates/name.pdf"` |
| Change my photo                | Replace `assets/images/profile.jpg` (keep the same name)        |

Rules: keep every `"quote"` and `,` comma. An empty value `""` or list `[]` is simply hidden on the site.

Skill cards never show a made-up percentage. They show the real places you used each skill (`usedIn`).

## Resume / CV
The Resume section is built from the same `data.js`, so it always matches the site.
- **View CV** opens it in a pop-up.
- **Download PDF** / **Download CV** give the file `assets/cv/Ambreen-Sultana-CV.pdf`.
- **Print** opens the print window (only the resume is printed).

The PDF leaves out your phone number and your references on purpose.
**After you change `data.js`, make a new PDF:** open the site, click **Print**, choose
**Save as PDF**, turn off "Headers and footers", and save it over `assets/cv/Ambreen-Sultana-CV.pdf`.

## Changing colours
At the top of `css/style.css`, edit the values in `:root`: `--bg` (background), `--text` (text), `--accent` (green for highlighted words), `--accent-dark` (darker green for buttons) and `--on-accent` (text on the buttons).

## Animations & effects
- CSS (`css/style.css`, look for `@keyframes`): loader, headline lines, neon shapes, photo scanner,
  rotating badge, film grain, aurora light, menu, cards, marquee.
- JavaScript (`js/main.js`, Part 2): loader counter, typing, count-up numbers, scroll reveal,
  custom cursor, 3D tilt, magnetic buttons, curved ribbon, About words lighting up, work panel growing,
  project filters, screenshot gallery, skills explorer, full-screen menu, sliding nav highlight,
  hide-on-scroll header, scroll progress bar, back-to-top ring, timeline line, live clock, particles.

They switch off automatically for visitors whose device is set to "reduce motion".
The custom cursor, tilt and magnetic effects only run on devices with a mouse.

## Project screenshots
The Blogsite screenshots in `assets/images/projects/` were taken from the BlogHub front-end pages
(`Desktop/BlogHub`). Its `index.html` and `blog-detail.html` are empty files, so those pages are not shown.
