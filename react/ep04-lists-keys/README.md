# React #4: Lists, Keys and Conditional Rendering

React · Episode 4 · Level 2

- Video: https://www.youtube.com/watch?v=-ko7eEinI6Q
- Lesson page: https://academy.pijuh.com/courses/react/episode/4

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Recorded with Node.js v24.11.0.

Commands used in the lesson:

```
# in react-receipt/
npm run build
```

## Your turn

Add a Remove last button to Receipt. It should drop the final item from the order, using order.slice(0, -1).

Hints:
- A button with an onClick that calls setOrder; slice(0, minus one) keeps everything except the last item; Expected: Add Samosa, then Remove last, brings back Chai, Mandazi and Tip

The answer is shown in **Practice Lab #4** and its code appears in [practice-lab/lab04](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
