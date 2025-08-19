'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import TodoForm from '@/app/components/TodoForm';

export default function EditTodoPage() {
  const [todo, setTodo] = useState(null);
  const router = useRouter();
  const params = useParams();   // ✅ get params in client component
  const id = params.id;

  useEffect(() => {
    if (!id) return;
    fetch(`/api/Todos/${id}`)
      .then(res => (res.ok ? res.json() : null))
      .then(setTodo);
  }, [id]);

  const handleUpdate = async (payload) => {
    const res = await fetch(`/api/Todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return alert('Failed to update');
    router.push('/');
  };

  if (!todo) return <div className="glass rounded-2xl p-6">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="glass rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-purple-700 dark:text-purple-300">Edit Task</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Update the fields and save.</p>
      </div>
      <TodoForm initialData={todo} onSubmit={handleUpdate} submitLabel="Update Task" />
    </div>
  );
}
