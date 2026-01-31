import { prisma } from "../../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const todos = await prisma.todo.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(todos);
  } catch (error) {
    return NextResponse.json({ error: "Veriler çekilemedi" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { title, description } = await req.json();
    const newTodo = await prisma.todo.create({
      data: { title, description, status: false },
    });
    return NextResponse.json(newTodo);
  } catch (error) {
    return NextResponse.json({ error: "Ekleme yapılamadı" }, { status: 500 });
  }
}