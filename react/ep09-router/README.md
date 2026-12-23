# React #9: Routing with React Router

React · Episode 9 · Level 2

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/react/episode/9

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

Add an About page at /about with its own NavLink, and add a Back to the menu link to the item page.

Hints:
- A new component, and a new <Route path="/about" …>; Put the Route before the * route; Link to="/menu" on ItemPage

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
