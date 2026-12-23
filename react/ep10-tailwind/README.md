# React #10: Styling with Tailwind

React · Episode 10 · Level 2

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/react/episode/10

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
# in react-receipt/
npm run build 2>&1 | sed 's/\x1b\[[0-9;]*m//g'; exit ${PIPESTATUS[0]}
npm run lint 2>&1 | sed 's/\x1b\[[0-9;]*m//g'; exit ${PIPESTATUS[0]}
```

## Your turn

Make the active NavLink stand out. Give NavLink a className function: ({ isActive }) => isActive ? "font-bold underline" : "opacity-80".

Hints:
- NavLink accepts a function as className; Write both class names in full; Expected: on /menu, only Menu is bold and underlined

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
