import { dbConnect } from "@/lib/mongodb";
import Todo from "@/models/Todo";
import { Types } from "mongoose";

function invalidId() {
  return new Response(JSON.stringify({ message: "Invalid id" }), { status: 400 });
}

export async function GET(_req, { params }) {
  await dbConnect();
  const { id } = await params;
  if (!Types.ObjectId.isValid(id)) return invalidId();
  const todo = await Todo.findById(id);
  if (!todo) return new Response(JSON.stringify({ message: "Not found" }), { status: 404 });
  return Response.json(todo);
}

export async function PUT(req, { params }) {
  await dbConnect();
  const { id } = await params;
  if (!Types.ObjectId.isValid(id)) return invalidId();

  const body = await req.json();
  const update = {};
  if (typeof body.title === "string") update.title = body.title.trim();
  if (typeof body.done === "boolean") update.done = body.done;

  const todo = await Todo.findByIdAndUpdate(id, update, { new: true });
  if (!todo) return new Response(JSON.stringify({ message: "Not found" }), { status: 404 });
  return Response.json(todo);
}

export async function DELETE(_req, { params }) {
  await dbConnect();
  const { id } = await params;
  if (!Types.ObjectId.isValid(id)) return invalidId();

  const res = await Todo.findByIdAndDelete(id);
  if (!res) return new Response(JSON.stringify({ message: "Not found" }), { status: 404 });
  return new Response(JSON.stringify({ ok: true }));
}
