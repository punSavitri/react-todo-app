import React from "react";
import { FaPen, FaSearch, FaTrash } from "react-icons/fa";

function Todolist() {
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
            />
            <button className="bg-green-500 hover:bg-green-700 active:bg-green-700 focus:bg-green-700 text-white font-bold py-2 px-4 text-nowrap rounded-full transform hover:scale-110 transition-all duration-300">
              Add Task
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
                className="w-full bg-gray-50 border border-gray-300 text-gray-90 text-sm rounded-lg py-2 px-4 focus:ring-blue-500 focus:border-blue-500 shadow-md"
              />
              <FaSearch className="absolute right-3 top-1 transform translate-y-1/2 text-gray-500" />
            </div>
          </div>
          {/* search task input field end */}
          <div className="flex justify-between items-center px-3 py-2 mt-3 rounded-lg bg-gray-400 text-white">
            <p className="text-wrap w-80 font-sans text-start">Add new task</p>
            <div className="flex space-x-2">
              <button className="bg-orange-300 px-3 py-2 rounded-lg transform hover:scale-105 transition-all duration-300 text-white">
                <FaPen />
              </button>
              <button className="bg-red-800 px-3 py-2 rounded-lg transform hover:scale-105 transition-all duration-300 text-white">
                <FaTrash />
              </button>
            </div>
          </div>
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
