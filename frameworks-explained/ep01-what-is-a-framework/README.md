# Frameworks Explained #1: What a Framework Is

Frameworks Explained · Episode 1 · Level 2

- Video: https://www.youtube.com/watch?v=gOndKbKcohU
- Lesson page: https://academy.pijuh.com/courses/frameworks-explained/episode/1

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Commands used in the lesson:

```
node library-vs-framework.js
node simulate.js index-vanilla.html
node simulate.js index-component.html
node snapshot.js index-component.html > browser-snapshot.html && cat browser-snapshot.html
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node library-vs-framework.js
HELLO SEEKERS!
framework: starting
framework: rendering
Cities: Nairobi, Lagos, Accra
framework: done
```

```
$ node simulate.js index-vanilla.html
Page: index-vanilla.html
after 3 adds   : [ ] Buy milk | [ ] Call mum | [ ] Pay rent  ->  3 left
after Done #1  : [x] Buy milk | [ ] Call mum | [ ] Pay rent  ->  2 left
after Delete #2: [x] Buy milk | [ ] Pay rent  ->  1 left
after odd text : [x] Buy milk | [ ] Pay rent | [ ] <img src=x onerror="alert(1)">  ->  2 left
img tags in list: 0
```


## Your turn

Add a "Clear done" button to the component version. Clicking it removes every finished task. • Add ONE new action that only changes the data • Add ONE button with a data-action attribute in the view • Then ask: what would the plain DOM version need?

Hints:


The answer is shown in **Practice Lab #1** and its code appears in [practice-lab/lab01](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
