# Adithyan M: portfolio

One 3D room, explored by scrolling: the desk, skills on the tabletop, projects on
the shelves, the ID card, and a mail window on the monitor. The room is modelled,
textured and lit in code with three.js. There are no downloaded 3D models.

## Preview

Open `index.html`, or serve the folder:

```sh
python -m http.server 5173 --bind 127.0.0.1
```

## Change something

| What | Where |
|---|---|
| Text, projects, skills, contact details | `index.html` (the sheet on the desk reads its skills from here) |
| Colours and layout of the panels | `styles.css` |
| Camera stops, light, furniture, shelf positions, ID card, pinboard notes | `src/room.js` |
| Objects on the shelves | `src/props.js` |
| The driver at the desk: body and poses | `src/person.js` |
| Helmet, race suit print and gloves | `src/suit.js` |
| Earlier figure in casual clothes (spare, not used) | `src/person-casual.js` |
| Resume | replace `Adithyan M.pdf` |

Then rebuild `room.js` and the single-file copy:

```sh
npm install
npm run build
```

A new project needs a button and an `article` in `index.html`, and an object with
the same id added in `src/room.js`. For the third shelf, also add the id to the
list in `pick()`.

## Publish

Upload `index.html`, `styles.css`, `room.js`, `fonts/`, `assets/` and
`Adithyan M.pdf`. The standalone HTML is one file with everything inside.

## Good to know

- Visitors who prefer reduced motion get still views. Without WebGL the page
  falls back to plain, readable sections.
- Quality adjusts itself on slower devices.
- The contact form prepares a draft in the visitor's email app. It sends nothing itself.
- Fonts: Anek Latin and Kalam, both under the SIL Open Font License.
