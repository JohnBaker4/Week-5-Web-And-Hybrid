import { useReducer } from 'react';
import { Todo } from '../components/Todo';

type Action =
  | { type: 'ADD'; title: string }
  | { type: 'TOGGLE'; id: string }
  | { type: 'REMOVE'; id: string };

function todoReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD':
      return [
        ...state,
        {
          id: Date.now().toString(),
          text: action.title,
          done: false,
        },
      ];

    case 'TOGGLE':
      return state.map(todo =>
        todo.id === action.id
          ? { ...todo, done: !todo.done }
          : todo
      );

    case 'REMOVE':
      return state.filter(todo => todo.id !== action.id);

    default:
      return state;
  }
}

export function useTodos() {
    const initialTasks: Todo[] = [
        { id: '1', text: 'Finish assignment', done: false },
        { id: '2', text: 'Play Dark Souls', done: true },
        { id: '3', text: 'Blast metal music', done: false },
    ];

    const [tasks, dispatch] = useReducer(todoReducer, initialTasks);

    const addTask = (text: string) => {
        if (!text.trim()) return;
        dispatch({ type: 'ADD', title: text });
    };

    const toggleTask = (id: string) => {
        dispatch({ type: 'TOGGLE', id: id });
    };

    const removeTask = (id: string) => {
        dispatch({ type: 'REMOVE', id: id });
    };

    return { tasks, addTask, toggleTask, removeTask };
}
