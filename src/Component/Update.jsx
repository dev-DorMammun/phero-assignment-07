import React from "react";

const Update = ({ tasks, resolved }) => {
  return (
    <div className="flex flex-col gap-6 sm:grid sm:grid-cols-2 section">
      <div className="p-[40px] text-center rounded-lg text-white progressCard">
        <h3 className="text-[24px]">In Progress</h3>
        <h1 className="text-[60px] font-bold">{tasks.length}</h1>
      </div>
      <div className="p-[40px] text-center resolvedCard rounded-lg text-white">
        <h3 className="text-[24px]">Resolved</h3>
        <h1 className="text-[60px] font-bold">{resolved.length}</h1>
      </div>
    </div>
  );
};

export default Update;
