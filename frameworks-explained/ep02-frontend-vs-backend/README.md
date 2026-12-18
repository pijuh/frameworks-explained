# Frameworks Explained #2: Frontend vs Backend

Frameworks Explained · Episode 2 · Level 2

- Video: https://www.youtube.com/watch?v=vSGsnNLRiTo
- Lesson page: https://academy.pijuh.com/courses/frameworks-explained/episode/2

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Commands used in the lesson:

```
# in Part 1 — tiny server with node:http (server.js)
node server.js   (background)
curl -s localhost:3000/
curl -s localhost:3000/todos
curl -i -s -X POST localhost:3000/todos -H 'Content-Type: application/json' -d '{"text":"Build a server"}'
curl -s -X POST localhost:3000/todos -H 'Content-Type: application/json' -d '{}'
curl -s localhost:3000/nope
# in Part 2 — same API with Express (express-app/)
curl -s localhost:3001/todos
curl -s -X POST localhost:3001/todos -H 'Content-Type: application/json' -d '{"text":"Compare with Express"}'
curl -s -X POST localhost:3001/todos -H 'Content-Type: application/json' -d '{}'
# in Part 4 — Next.js meta-framework (next-app/): scaffold + one page + one API route
curl -s localhost:3002/api/todos
curl -s localhost:3002/todos | grep -o '<main>.*</main>'
# in (create-next-app output above in Part 4 is the same scaffold, copied into code/next-app with two files added)
npx --yes @nestjs/cli@latest new nest-app --skip-install --skip-git --package-manager npm | grep -E 'CREATE|Successfully'
```

## Your turn

Add a DELETE /todos?id=N route to server.js. Send 204 when the to-do is removed, and 404 when that id doesn't exist. • Read the id: new URL(req.url, "http://localhost").searchParams • Find it with findIndex, remove it with splice • Test: curl -i -X DELETE "localhost:3000/todos?id=2"

Hints:


The answer is shown in **Practice Lab #2** and its code appears in [practice-lab/lab02](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
