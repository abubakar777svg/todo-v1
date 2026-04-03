// TodoItem.jsx
import React, { useContext, useState } from "react";
import { FaCheckCircle, FaEdit, FaTrash, FaTimes } from "react-icons/fa";

import { ContextApi } from "../context/ContextApi";

const TodoItem = ({ todo }) => {
  const {
    title,
    setTitle,
    description,
    setDescription,
    setIsCompleted,
    handleToggleComplete,
    handleDeleteTodo,
    handleUpdateTodo,
  } = useContext(ContextApi);

  const [openPopup, setOpenPopup] = useState(false);

  // open edit popup and fill context state
  const openEditPopup = () => {
    setTitle(todo.title);
    setDescription(todo.description);
    setIsCompleted(todo.isCompleted);
    setOpenPopup(true);
  };

  const handleSave = () => {
    handleUpdateTodo(todo._id);
    setOpenPopup(false);
  };

  return (
    <>
      {/* Todo Card */}
      <div className="bg-white shadow rounded-lg p-4 border hover:shadow-md transition">
        <div className="flex justify-between items-start">
          {/* left */}
          <div className="flex gap-3 w-full">
            {/* checkbox hidden if completed */}
            {!todo.isCompleted && (
              <input
                type="checkbox"
                className="mt-1 w-4 h-4 cursor-pointer"
                onChange={() => handleToggleComplete(todo._id)}
              />
            )}

            <div>
              {/* title */}
              <h3
                className={`text-lg font-semibold ${
                  todo.isCompleted
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {todo.title}
              </h3>

              {/* description */}
              <p
                className={`mt-2 ${
                  todo.isCompleted
                    ? "line-through text-gray-400"
                    : "text-gray-600"
                }`}
              >
                {todo.description}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                {new Date(todo.createdAt).toLocaleString()}
              </p>
            </div>
          </div>

          {/* right icons */}
          <div className="flex gap-4">
            {todo.isCompleted && (
              <FaCheckCircle className="text-green-500 text-xl cursor-pointer" />
            )}

            <FaEdit
              onClick={openEditPopup}
              className="text-blue-500 text-lg cursor-pointer"
            />

            <FaTrash
              onClick={() => handleDeleteTodo(todo._id)}
              className="text-red-500 text-lg cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* popup */}
      {openPopup && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
            <FaTimes
              onClick={() => setOpenPopup(false)}
              className="absolute right-4 top-4 cursor-pointer"
            />

            <h2 className="text-xl font-bold mb-4">Edit Todo</h2>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border p-2 rounded w-full mb-3"
            />

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="border p-2 rounded w-full mb-4"
            />

            <button
              onClick={handleSave}
              className="bg-blue-500 text-white px-4 py-2 rounded w-full cursor-pointer"
            >
              Update Todo
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default TodoItem;
