import { dbConnect } from "@/lib/mongodb";
import Todo from "@/models/Todo";

export async function GET() {
  await dbConnect();
  const todos = await Todo.find().sort({ createdAt: -1 });
  return Response.json(todos);
}

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    if (!body?.title || !body.title.trim()) {
      return new Response(JSON.stringify({ message: "title is required" }), {
        status: 400,
      });
    }
    const todo = await Todo.create({ title: body.title.trim() });
    return new Response(JSON.stringify(todo), { status: 201 });
  } catch (e) {
    return new Response(JSON.stringify({ message: "Server error" }), {
      status: 500,
    });
  }
}
