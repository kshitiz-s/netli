import React from 'react';
import { type Todo } from '../types';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onEditTodo: (id: string, newText: string) => void;
  onReorderTodos: (reordered: Todo[]) => void;
  filter: 'all' | 'active' | 'completed';
  isReorderEnabled: boolean;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggleTodo, onDeleteTodo, onEditTodo, onReorderTodos, filter, isReorderEnabled }) => {
  const dragItem = React.useRef<number | null>(null);
  const dragOverItem = React.useRef<number | null>(null);

  const handleDragSort = () => {
    if (dragItem.current === null || dragOverItem.current === null) return;
    
    let _todos = [...todos];
    const draggedItemContent = _todos.splice(dragItem.current, 1)[0];
    _todos.splice(dragOverItem.current, 0, draggedItemContent);
    
    dragItem.current = null;
    dragOverItem.current = null;
    
    onReorderTodos(_todos);
  };
  
  if (todos.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10 mt-6 border-t border-white/10">
        <p className="text-lg">You're all caught up!</p>
        <p>Add a task to get started.</p>
      </div>
    );
  }

  return (
    <ul className="mt-6">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
          onEditTodo={onEditTodo}
          filter={filter}
          draggable={isReorderEnabled}
          onDragStart={isReorderEnabled ? () => (dragItem.current = index) : undefined}
          onDragEnter={isReorderEnabled ? () => (dragOverItem.current = index) : undefined}
          onDragEnd={isReorderEnabled ? handleDragSort : undefined}
          onDragOver={isReorderEnabled ? (e) => e.preventDefault() : undefined}
        />
      ))}
    </ul>
  );
};

export default TodoList;