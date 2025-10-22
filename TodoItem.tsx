import React, { useState, useRef, useEffect } from 'react';
import { type Todo } from '../types';
import { CheckIcon, EditIcon, SaveIcon, TrashIcon, DragHandleIcon } from './icons';

interface TodoItemProps {
  todo: Todo;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onEditTodo: (id: string, newText: string) => void;
  filter: 'all' | 'active' | 'completed';
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent<HTMLElement>) => void;
  onDragEnter?: (e: React.DragEvent<HTMLElement>) => void;
  onDragEnd?: (e: React.DragEvent<HTMLElement>) => void;
  onDragOver?: (e: React.DragEvent<HTMLElement>) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ 
  todo, onToggleTodo, onDeleteTodo, onEditTodo, filter,
  draggable, onDragStart, onDragEnter, onDragEnd, onDragOver 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const editInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [exitAction, setExitAction] = useState<'delete' | 'toggle' | null>(null);

  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus();
    }
  }, [isEditing]);
  
  const handleSave = () => {
    if (editText.trim()) {
      onEditTodo(todo.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const formatDueDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      timeZone: 'Asia/Kolkata'
    };
    try {
      return new Date(dateString).toLocaleString('en-IN', options);
    } catch (e) {
      return "Invalid Date";
    }
  };

  const handleDragStartInternal = (e: React.DragEvent<HTMLElement>) => {
    setIsDragging(true);
    if (onDragStart) onDragStart(e);
  };

  const handleDragEndInternal = (e: React.DragEvent<HTMLElement>) => {
    setIsDragging(false);
    if (onDragEnd) onDragEnd(e);
  };

  const handleToggle = () => {
    const disappearsOnToggle =
      (filter === 'active' && !todo.completed) || // Completing an active item removes it from 'active' view
      (filter === 'completed' && todo.completed); // Un-completing a completed item removes it from 'completed' view

    if (disappearsOnToggle) {
      setExitAction('toggle');
    } else {
      onToggleTodo(todo.id);
    }
  };

  const handleDelete = () => {
    setExitAction('delete');
  };

  const handleAnimationEnd = () => {
    if (exitAction === 'delete') {
      onDeleteTodo(todo.id);
    } else if (exitAction === 'toggle') {
      onToggleTodo(todo.id);
    }
  };

  const itemClasses = `
    group flex items-center justify-between p-4 border-b border-white/10
    transition-all duration-300 ease-out [transform-style:preserve-3d]
    hover:bg-white/[.03] hover:border-transparent hover:shadow-[0_0_20px_theme(colors.orange.500/50%)]
    hover:[transform:translateZ(30px)_scale(1.02)]
    ${isDragging ? 'opacity-50 [transform:translateZ(30px)_scale(1.03)] shadow-[0_0_30px_theme(colors.amber.400/70%)]' : ''}
    ${exitAction ? 'animate-fadeOut' : 'animate-fadeIn'}
  `;

  return (
    <li className={itemClasses} onAnimationEnd={handleAnimationEnd}>
      <div className="flex items-center gap-4 flex-grow min-w-0">
        {draggable && (
          <div
            draggable={true}
            onDragStart={handleDragStartInternal}
            onDragEnter={onDragEnter}
            onDragEnd={handleDragEndInternal}
            onDragOver={onDragOver}
            className="cursor-grab text-gray-500 hover:text-white transition-colors p-1"
            aria-label="Drag to reorder"
          >
            <DragHandleIcon className="w-5 h-5" />
          </div>
        )}
        <button
          onClick={handleToggle}
          className={`
            w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 flex-shrink-0
            group-hover:border-orange-400
            ${todo.completed ? 'border-orange-400 bg-orange-400' : 'border-gray-500'}
          `}
          aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {todo.completed && <CheckIcon className="w-4 h-4 text-gray-900" />}
        </button>
        
        <div className="flex-grow min-w-0">
          {isEditing ? (
            <input
              ref={editInputRef}
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleSave}
              className="bg-transparent text-gray-200 w-full focus:outline-none"
            />
          ) : (
            <>
              <span 
                className={`block truncate cursor-pointer ${todo.completed ? 'text-gray-500 line-through opacity-70' : 'text-gray-200'}`}
                onClick={handleToggle}
                title={todo.text}
              >
                {todo.text}
              </span>
              {todo.dueDate && (
                <p className="text-xs text-amber-300/80 mt-1">
                  {formatDueDate(todo.dueDate)}
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-2 ml-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {isEditing ? (
          <button onClick={handleSave} className="text-green-400 hover:text-green-300 transition-colors" aria-label="Save task">
            <SaveIcon className="w-5 h-5" />
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="text-gray-400 hover:text-amber-400 transition-colors" aria-label="Edit task">
            <EditIcon className="w-5 h-5" />
          </button>
        )}
        <button onClick={handleDelete} className="text-gray-400 hover:text-red-500 transition-colors" aria-label="Delete task">
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </li>
  );
};

export default TodoItem;