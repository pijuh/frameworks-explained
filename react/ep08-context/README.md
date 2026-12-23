# React #8: Context

React · Episode 8 · Level 2

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/react/episode/8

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

Create a CurrencyContext with the default "KES". Make LineItem read the currency from context instead of typing KES. Wrap part of the page in a provider with "USD" and check both labels.

Hints:
- createContext("KES") — a string default is fine here; LineItem: const currency = useContext(CurrencyContext); Expected: Chai: KES 350 outside, Chai: USD 2.7 inside the USD provider

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
