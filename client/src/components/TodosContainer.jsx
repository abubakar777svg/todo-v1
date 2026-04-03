// TodosContainer.jsx
import React, { useContext } from "react";
import { ContextApi } from "../context/ContextApi";
import TodoItem from "./TodoItem";

const TodosContainer = () => {
  const { todos } = useContext(ContextApi);

  if (!todos || todos.length === 0) {
    return <p className="text-center mt-10 text-gray-500">No todos yet...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Your Todos</h2>

      <div className="grid gap-4">
        {todos.map((todo) => (
          <TodoItem key={todo._id} todo={todo} />
        ))}
      </div>
    </div>
  );
};

export default TodosContainer;
