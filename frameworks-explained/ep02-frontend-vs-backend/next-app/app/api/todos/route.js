// BACKEND inside Next.js: this file answers GET /api/todos on the server.
const todos = [{ id: 1, text: "Learn what a framework is", done: true }];

export async function GET() {
  return Response.json(todos);
}
