import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Todo } from '@/types/todo';

export interface TodosState {
  items: Todo[];
}

const initialState: TodosState = {
  items: [],
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<Todo>) => {
      state.items.unshift(action.payload);
    },
    removeTodo: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((todo) => todo.id !== action.payload);
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.items.find((item) => item.id === action.payload);

      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    clearTodos: (state) => {
      state.items = [];
    },
  },
});

export const { addTodo, removeTodo, toggleTodo, clearTodos } = todosSlice.actions;

export const todosReducer = todosSlice.reducer;

export default todosReducer;
