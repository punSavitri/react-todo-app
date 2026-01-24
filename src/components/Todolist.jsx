import React, { useState } from "react";
import { FaPen, FaSearch, FaTrash } from "react-icons/fa";

function Todolist() {
  //define state variables
  const [inputTask, setInputTask] = useState("");
  const [list, setList] = useState([]);
  console.log(list);
  const [editTask, setEditTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  //adding task
  const handleAddTask = () => {
    if (inputTask.trim() !== "") {
      setList([...list, inputTask]);
      setInputTask("");
    }
  };

  //filter task based on search query
  const filteredTasks = searchQuery
    ? list.filter((task) =>
        task.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : list;

  //handle edit task
  const handleEditTask = (index) => {
    setEditTask(index);
    setInputTask(list[index]);
  };
  //handle update task
  const handleUpdateTask = () => {
    if (inputTask.trim() !== "") {
      const updateTask = list.map((item, index) =>
        index === editTask ? inputTask : item,
      );
      setList(updateTask);
      setEditTask(null);
      setInputTask("");
    }
  };
  //handle delete task
  const handleDeleteTask = (index) => {
    setList([...list.filter((_, i) => i !== index)]);
  };

  return (
    <>
      <div className="min-h-screen flex flex-col justify-center items-center text-gray-800">
        {/* Title heading start */}
        <div className="text-center">
          <h1 className="text-5xl font-bold">To-Do App</h1>
        </div>
        {/* title heading end */}
        <div className="container bg-transparent p-8 max-w-lg">
          {/* task input field start */}
          <div className="flex justify-center items-center space-x-3">
            <input
              type="text"
              className="w-full bg-gray-50 border border-gray-300 text-gray-90 text-sm rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500 shadow-md"
              value={inputTask}
              maxLength={35}
              onChange={(e) => setInputTask(e.target.value)}
            />
            <button
              onClick={editTask !== null ? handleUpdateTask : handleAddTask}
              className="bg-green-500 hover:bg-green-700 active:bg-green-700 focus:bg-green-700 text-white font-bold py-2 px-4 text-nowrap rounded-full transform hover:scale-110 transition-all duration-300"
            >
              {editTask !== null ? "Update Task" : "Add Task"}
            </button>
          </div>
        </div>
        {/* task input field end */}
        <div className="container bg-slate-200 p-9 rounded-lg max-w-xl shadow-2xl transform hover:scale-105 transition-all duration-300">
          {/* search task input field start */}
          <div className="flex items-center justify-center">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                className="w-full bg-gray-50 border border-gray-300 text-gray-90 text-sm rounded-lg py-2 px-4 focus:ring-blue-500 focus:border-blue-500 shadow-md"
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <FaSearch className="absolute right-3 top-1 transform translate-y-1/2 text-gray-500" />
            </div>
          </div>
          {/* search task input field end */}
          {/* all task list start */}
          {filteredTasks.map((item, index) => (
            <div
              className="flex justify-between items-center px-3 py-2 mt-3 rounded-lg bg-gray-400 text-white"
              key={index}
            >
              <p className="text-wrap w-80 font-sans text-start">{item}</p>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditTask(index)}
                  className="bg-orange-300 px-3 py-2 rounded-lg transform hover:scale-105 transition-all duration-300 text-white"
                >
                  <FaPen />
                </button>
                <button
                  onClick={() => handleDeleteTask(index)}
                  className="bg-red-800 px-3 py-2 rounded-lg transform hover:scale-105 transition-all duration-300 text-white"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}

          {/* All task list end */}
        </div>
      </div>
      <div className="fixed bottom-0 inset-x-0 mb-8 flex justify-center items-center">
        <p className="text-xs font-mono rounded-lg w-100 p-1">
          This project was coded by{" "}
          <a
            href="https://github.com/punSavitri"
            title="GitHub repo link"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Savitri Pun
          </a>{" "}
          and{" "}
          <a
            href="https://github.com/punSavitri/react-todo-app.git"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:text-blue-800 underline"
          >
            is open-sourced on GitHub
          </a>{" "}
        </p>
      </div>
    </>
  );
}

export default Todolist;
