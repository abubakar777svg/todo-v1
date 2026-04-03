import React from "react";
import AddTodo from "../components/AddTodo";
import TodosContainer from "../components/TodosContainer";

const Home = () => {
  return (
    <div>
      <AddTodo />
      <TodosContainer />
    </div>
  );
};

export default Home;
