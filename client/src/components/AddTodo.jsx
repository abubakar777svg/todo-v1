// AddTodo.jsx
import React, { useContext } from "react";
import { ContextApi } from "../context/ContextApi";
import { FaPlusCircle } from "react-icons/fa";

const AddTodo = () => {
  const { title, setTitle, description, setDescription, handleAddTodo } =
    useContext(ContextApi);

  return (
    <div className="flex justify-center mt-10 px-4">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
          <FaPlusCircle className="text-blue-500" />
          Add New Todo
        </h2>

        <form onSubmit={handleAddTodo} className="flex flex-col gap-4">
          {/* Title */}
          <input
            type="text"
            placeholder="Enter todo title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Description */}
          <textarea
            placeholder="Enter description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Button */}
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition cursor-pointer flex items-center justify-center gap-2"
          >
            <FaPlusCircle />
            Add Todo
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTodo;
