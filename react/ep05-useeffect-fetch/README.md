# React #5: useEffect and Fetching Data

React · Episode 5 · Level 2

- Video: https://www.youtube.com/watch?v=skNy_UhvEsI
- Lesson page: https://academy.pijuh.com/courses/react/episode/5

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
# in react-receipt/
npm run build 2>&1 | sed 's/\x1b\[[0-9;]*m//g'; exit ${PIPESTATUS[0]}
```

## Your turn

Add an OpenTimer component that shows Open for N seconds and counts up every second. Use setInterval in useEffect, and clear it in the cleanup.

Hints:
- useEffect(..., []) so the timer starts once; setSeconds((s) => s + 1) inside the interval; return () => clearInterval(id) — without it, StrictMode makes it count twice as fast

The answer is shown in **Practice Lab #5** and its code appears in [practice-lab/lab05](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
