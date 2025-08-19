import { NextResponse } from 'next/server';
import { getStore } from '../store';

// GET /api/todos/:id
export async function GET(_req, { params }) {
  const { id } = params;
  const todos = getStore();
  const todo = todos.find(t => t.id === Number(id));
  if (!todo) return NextResponse.json({ message: 'Not found' }, { status: 404 });
  return NextResponse.json(todo, { status: 200 });
}

// PUT /api/todos/:id
export async function PUT(req, { params }) {
  const { id } = params;
  const todos = getStore();
  const idx = todos.findIndex(t => t.id === Number(id));
  if (idx === -1) return NextResponse.json({ message: 'Not found' }, { status: 404 });

  try {
    const body = await req.json();
    todos[idx] = {
      ...todos[idx],
      ...(body.title !== undefined ? { title: String(body.title) } : {}),
      ...(body.completed !== undefined ? { completed: Boolean(body.completed) } : {}),
      ...(body.tag !== undefined ? { tag: String(body.tag) } : {}),
    };
    return NextResponse.json(todos[idx], { status: 200 });
  } catch {
    return NextResponse.json({ message: 'Invalid JSON' }, { status: 400 });
  }
}

// DELETE /api/todos/:id
export async function DELETE(_req, { params }) {
  const { id } = params;
  let todos = getStore();
  const before = todos.length;
  globalThis.__TODOS__ = todos.filter(t => t.id !== Number(id));
  const deleted = before !== globalThis.__TODOS__.length;

  return deleted
    ? new NextResponse(null, { status: 204 })
    : NextResponse.json({ message: 'Not found' }, { status: 404 });
}
