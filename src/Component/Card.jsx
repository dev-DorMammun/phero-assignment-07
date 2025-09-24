import React from "react";

const Card = ({ item, handleClick }) => {
  return (
    <div
      className="p-3 bg-base-100 shadow-md rounded-md flex flex-col gap-3 justify-between cursor-pointer"
      onClick={() => handleClick(item)}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[18px] font-semibold">{item.title}</h2>
        <div
          className="bg-[#00800033] flex gap-2 items-center
          py-[5px] px-2 rounded-[12px]"
          style={
            item.status === "Open"
              ? { backgroundColor: "#00800033", color: "#008000b3" }
              : { backgroundColor: "#ffff0033", color: "#BA8E23" }
          }
        >
          <div
            className="h-[15px] w-[15px] rounded-[50%]"
            style={
              item.status === "Open"
                ? { backgroundColor: "#008000b3" }
                : { backgroundColor: "#BA8E23" }
            }
          ></div>
          {item.status}
        </div>
      </div>
      <div className="text-gray-400 text-[14px]">{item.description}</div>
      <div className="text-gray-400 flex justify-between items-center text-[14px]">
        <div className="space-x-3 flex items-center">
          <h3>#{item.id}</h3>
          <h3
            style={
              item.priority === "Low"
                ? { color: "var(--color-green-600)" }
                : item.priority === "Medium"
                  ? { color: "var(--color-yellow-600)" }
                  : { color: "var(--color-red-600)" }
            }
          >
            {item.priority.toUpperCase()} PRIORITY
          </h3>
        </div>
        <div className="space-x-3 flex items-center">
          <h3>{item.customer}</h3>
          <div className="flex space-x-1 items-center">
            <i className="fa-solid fa-calendar mr-1"></i>
            {item.createdAt}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
