import React from "react";
import Card from "./Card";

const CardContainer = ({ objectArray, handleClick }) => {
  return (
    <div className="space-y-4 sm:col-span-7">
      <h1 className="text-3xl font-bold text-gray-500">Customer Tickets</h1>
      <div className="grid gap-5 lg:grid-cols-2 bg-base-200">
        {objectArray.map((item) => (
          <Card item={item} key={item.id} handleClick={handleClick} />
        ))}
      </div>
    </div>
  );
};

export default CardContainer;
