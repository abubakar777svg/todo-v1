import React, { useEffect, useState } from "react";
import { createContext } from "react";
export const ContextApi = createContext();
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
const ContextApiProvider = ({ children }) => {
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const [authState, setAuthState] = useState("Login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${serverUrl}/api/user/login`,
        {
          email,
          password,
        },
        { withCredentials: true },
      );

      if (response?.data?.success) {
        toast.success(response?.data?.message);
        getUser();
        getAllTodos();
        navigate("/");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${serverUrl}/api/user/register`,
        {
          name,
          email,
          password,
        },
        { withCredentials: true },
      );

      if (response?.data?.success) {
        toast.success(response?.data?.message);
        getUser();
        getAllTodos();
        navigate("/");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const handleLogout = async () => {
    try {
      const response = await axios.get(`${serverUrl}/api/user/logout`, {
        withCredentials: true,
      });
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        setUser(null);
        navigate("/auth");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const getUser = async () => {
    try {
      const response = await axios.get(`${serverUrl}/api/user/me`, {
        withCredentials: true,
      });
      setUser(response?.data?.user);
    } catch (error) {
      console.log(error?.response?.data?.message);
    }
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${serverUrl}/api/todo/add`,
        {
          title,
          description,
        },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        toast.success(response?.data?.message);
        getAllTodos();
        setTitle("");
        setDescription("");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const handleDeleteTodo = async (todoId) => {
    try {
      const response = await axios.post(
        `${serverUrl}/api/todo/delete`,
        { todoId: todoId },
        {
          withCredentials: true,
        },
      );
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        getAllTodos();
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const handleToggleComplete = async (todoId) => {
    try {
      const response = await axios.post(
        `${serverUrl}/api/todo/complete`,
        { todoId: todoId },
        {
          withCredentials: true,
        },
      );
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        getAllTodos();
        setIsCompleted(!isCompleted);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const handleUpdateTodo = async (todoId) => {
    try {
      const response = await axios.post(
        `${serverUrl}/api/todo/update`,
        { todoId: todoId, title, description },
        {
          withCredentials: true,
        },
      );
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        getAllTodos();
        setTitle("");
        setDescription("");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const getAllTodos = async () => {
    try {
      const response = await axios.get(`${serverUrl}/api/todo/all`, {
        withCredentials: true,
      });
      if (response?.data?.success) {
        setTodos(response?.data?.todos);
      }
    } catch (error) {
      console.log(error?.response?.data?.message);
    }
  };

  useEffect(() => {
    getUser();
    getAllTodos();
  }, []);

  const value = {
    authState,
    setAuthState,
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    user,
    handleLogin,
    handleSignup,
    handleLogout,
    title,
    setTitle,
    description,
    setDescription,
    handleAddTodo,
    todos,
    isCompleted,
    setIsCompleted,
    handleDeleteTodo,
    handleToggleComplete,
    handleUpdateTodo,
  };

  return (
    <>
      <ContextApi.Provider value={value}>{children}</ContextApi.Provider>
    </>
  );
};

export default ContextApiProvider;
