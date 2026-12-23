# React #7: Custom Hooks

React · Episode 7 · Level 2

- Video: https://www.youtube.com/watch?v=_PyzxgFYeV0
- Lesson page: https://academy.pijuh.com/courses/react/episode/7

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

Write useToggle(initialValue) that returns [on, toggle]. Use it in App for a Hide menu / Show menu button that shows and hides the Menu card.

Hints:
- Inside: useState(initialValue), and toggle calls setOn((value) => !value); Return the pair as an array, like useState; Expected: Hide menu removes the menu card; the button then reads Show menu

The answer is shown in **Practice Lab #5** and its code appears in [practice-lab/lab05](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
