# React #6: Lifting State and Composition

React · Episode 6 · Level 2

- Video: https://www.youtube.com/watch?v=BSqTkIJynf4
- Lesson page: https://academy.pijuh.com/courses/react/episode/6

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

Add a Remove button to each receipt line. App gets removeItem(id), passes it down as onRemove, and LineItem calls it. The Tip line has no button.

Hints:
- In App: setOrder(order.filter((item) => item.id !== id)); Receipt passes onRemove={() => onRemove(item.id)} to each LineItem; Expected: Add Samosa, then Remove Mandazi leaves Chai, Samosa and Tip: KES 43

The answer is shown in **Practice Lab #5** and its code appears in [practice-lab/lab05](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
