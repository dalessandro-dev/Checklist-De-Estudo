import { useEffect, useState } from "react";
import TodoContext from "./TodoContext";

const TODOS = "todos";

export function TodoProvider({ children }) {
  const savedTodos = localStorage.getItem(TODOS);

  const [todos, setTodos] = useState(savedTodos ? JSON.parse(savedTodos) : []);

  useEffect(() => {
    localStorage.setItem(TODOS, JSON.stringify(todos));
  }, [todos]);

  const [showDialog, setShowDialog] = useState(false);

  const [selectedTodo, setSelectedTodo] = useState(null);

  const closeDialog = () => {
    setShowDialog(false);
    setSelectedTodo(null);
  };

  const openDialog = (todo) => {
    if (todo) {
      setSelectedTodo(todo);
    }
    setShowDialog(true);
  };

  const updateItem = (id, description, completed) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            description: description || todo.description,
            completed: completed !== undefined ? completed : todo.completed,
          };
        }
        return todo;
      }),
    );
  };

  const deleteItem = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const createItem = (description) => {
    setTodos((prevState) => {
      const item = {
        id: prevState.length + 1,
        description,
        createdAt: new Date().toISOString(),
        completed: false,
      };

      return [...prevState, item];
    });
  };

  return (
    <TodoContext
      value={{
        todos,
        createItem,
        deleteItem,
        updateItem,
        openDialog,
        closeDialog,
        selectedTodo,
        showDialog,
      }}
    >
      {children}
    </TodoContext>
  );
}
