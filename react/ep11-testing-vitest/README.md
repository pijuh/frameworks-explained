# React #11: Testing Basics with Vitest

React · Episode 11 · Level 2

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/react/episode/11

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
# in react-receipt/
npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom
npx vitest run src/money.test.js
npx vitest run src/LineItem.test.jsx src/Counter.test.jsx
npm test -- --run
npx vitest run --reporter=verbose
```

## Your turn

Write src/OrderForm.test.jsx: type "No onions" into the Special request box, click Save request, then expect "Last request: No onions" on the page and the request box to be empty.

Hints:
- screen.getByPlaceholderText('Special request'); await user.type(box, 'No onions'); expect(box).toHaveValue('')

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
