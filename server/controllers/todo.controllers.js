import TodoModel from "../models/todo.model.js";

export const addTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    const { userId } = req.user;

    if (!title || !description) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const todo = await TodoModel.create({ title, description, user: userId });
    res
      .status(200)
      .json({ success: true, message: "Todo added successfully", todo });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const { title, description, todoId } = req.body;

    await TodoModel.findByIdAndUpdate(
      todoId,
      { title, description },
      { new: true },
    );
    res
      .status(200)
      .json({ success: true, message: "Todo updated successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const { todoId } = req.body;

    await TodoModel.findByIdAndDelete(todoId);
    res
      .status(200)
      .json({ success: true, message: "Todo deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllTodo = async (req, res) => {
  try {
    const { userId } = req.user;

    const todos = await TodoModel.find({ user: userId });
    res
      .status(200)
      .json({ success: true, message: "Todos fetched successfully", todos });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateIsCompleted = async (req, res) => {
  try {
    const { todoId } = req.body;

    const todo = await TodoModel.findById(todoId);

    todo.isCompleted = !todo.isCompleted;
    await todo.save();

    res
      .status(200)
      .json({ success: true, message: "Todo Marked as Completed!" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
