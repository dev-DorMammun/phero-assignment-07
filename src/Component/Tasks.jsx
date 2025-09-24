import React from "react";

const Tasks = ({ tasks, handleResolve, resolved }) => {
  return (
    <div className="space-y-4 col-span-2">
      <h1 className="text-3xl font-bold text-gray-500 text-nowrap">
        Task Status
      </h1>
      {tasks.length === 0 ? (
        <p className="text-gray-400">Select a ticket to add to Task Status</p>
      ) : (
        ""
      )}
      {tasks.map((item, index) => (
        <div
          className="p-3 bg-base-100 rounded-md w-full font-semibold space-y-3 shadow-sm"
          key={index}
        >
          <h2>{item.title}</h2>
          <button
            className="btn w-full bg-[#02A53B] rounded-sm text-white"
            onClick={() => handleResolve(item)}
          >
            Complete
          </button>
        </div>
      ))}
      <h1 className="text-3xl font-bold text-gray-500 text-nowrap">
        Resolved Tasks
      </h1>
      {resolved.length === 0 ? (
        <p className="text-gray-400">No Resolved Task Yet</p>
      ) : (
        ""
      )}
      {resolved.map((item, index) => (
        <div
          className="p-3 bg-[#E0E7FF] rounded-md w-full font-semibold space-y-3 shadow-sm"
          key={index}
        >
          <h2>{item.title}</h2>
        </div>
      ))}
    </div>
  );
};

export default Tasks;
