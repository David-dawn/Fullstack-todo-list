import { NextResponse } from 'next/server';
import { getStore } from './store';

// GET /api/todos
export async function GET() {
  return NextResponse.json(getStore(), { status: 200 });
}

// POST /api/todos
export async function POST(req) {
  try {
    const body = await req.json();
    const title = String(body?.title ?? '').trim();
    if (!title) {
      return NextResponse.json({ message: 'Title is required' }, { status: 400 });
    }

    const todos = getStore();
    const newTodo = {
      id: Date.now(),
      title,
      completed: Boolean(body?.completed ?? false),
      tag: String(body?.tag ?? ''),
    };
    todos.unshift(newTodo);

    return NextResponse.json(newTodo, { status: 201 });
  } catch {
    return NextResponse.json({ message: 'Invalid JSON' }, { status: 400 });
  }
}
