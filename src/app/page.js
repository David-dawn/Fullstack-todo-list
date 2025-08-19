import TodoList from './components/TodoList';

export default function Home() {
  return (
    <main className="space-y-6">
      <div className="glass rounded-2xl p-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-purple-700 dark:text-purple-300">
          Your Todos
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Add, edit, and track tasks with a clean, responsive UI.
        </p>
      </div>
      <TodoList />
    </main>
  );
}
