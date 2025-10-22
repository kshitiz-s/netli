import React, { useState, useCallback } from 'react';
import { type Todo } from './types';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const addTodo = useCallback((text: string) => {
    if (text.trim() === '') return;
    const newTodo: Todo = {
      id: `${Date.now()}-${Math.random()}`,
      text: text,
      completed: false,
      dueDate: new Date().toISOString(),
    };
    setTodos(prevTodos => [newTodo, ...prevTodos]);
  }, [setTodos]);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, [setTodos]);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, [setTodos]);

  const editTodo = useCallback((id: string, newText: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  }, [setTodos]);
  
  const clearCompleted = useCallback(() => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
  }, [setTodos]);

  const reorderTodos = useCallback((reorderedTodos: Todo[]) => {
    setTodos(reorderedTodos);
  }, [setTodos]);

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });
  
  const hasCompletedTodos = todos.some(todo => todo.completed);

  return (
    <div className="min-h-screen text-gray-100 flex flex-col items-center p-4 selection:bg-orange-500/80 selection:text-white">
      <div className="w-full max-w-2xl mx-auto">
        <Header />
        <main className="mt-6 sm:mt-8 bg-black/20 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl shadow-orange-500/10 p-4 md:p-6">
          <TodoInput onAddTodo={addTodo} />
          <TodoList
            todos={filteredTodos}
            onToggleTodo={toggleTodo}
            onDeleteTodo={deleteTodo}
            onEditTodo={editTodo}
            onReorderTodos={reorderTodos}
            filter={filter}
            isReorderEnabled={filter === 'all'}
          />
          {todos.length > 0 && (
            <div className="mt-6 flex flex-col sm:flex-row sm:justify-between items-center gap-4 text-sm text-gray-400 border-t border-white/10 pt-4">
              <div className="flex items-center gap-4">
                <span className="sm:text-left">{todos.filter(t => !t.completed).length} items left</span>
                <div className="h-5">
                  {filter === 'completed' && hasCompletedTodos && (
                      <button onClick={clearCompleted} className="hover:text-red-400 transition-colors">
                        Clear Completed
                      </button>
                  )}
                </div>
              </div>
              <div className="flex justify-center gap-2 order-first sm:order-none bg-black/20 p-1 rounded-lg">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1 rounded-md transition-all text-sm font-medium ${
                    filter === 'all' ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg shadow-orange-500/20' : 'hover:bg-white/10'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('active')}
                  className={`px-3 py-1 rounded-md transition-all text-sm font-medium ${
                    filter === 'active' ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg shadow-orange-500/20' : 'hover:bg-white/10'
                  }`}
                >
                  Active
                </button>
                <button
                  onClick={() => setFilter('completed')}
                  className={`px-3 py-1 rounded-md transition-all text-sm font-medium ${
                    filter === 'completed' ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg shadow-orange-500/20' : 'hover:bg-white/10'
                  }`}
                >
                  Completed
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;
