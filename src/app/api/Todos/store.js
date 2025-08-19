// Single in-memory store
if (!globalThis.__TODOS__) {
  globalThis.__TODOS__ = [
    { id: 1, title: 'Learn Next.js API Routes', completed: false, tag: 'Work' },
    { id: 2, title: 'Build a beautiful Todo App', completed: true, tag: 'Personal' },
  ];
}

export const getStore = () => globalThis.__TODOS__;
