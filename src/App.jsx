import React, { use, useEffect, useState } from "react";
import Navbar from "./Component/Navbar";
import CardContainer from "./Component/CardContainer";
import Tasks from "./Component/Tasks";
import Update from "./Component/Update";
import Footer from "./Component/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

const getItemTasks = () => {
  return localStorage.getItem("tasks")
    ? JSON.parse(localStorage.getItem("tasks"))
    : [];
};

const getItemResolves = () => {
  return localStorage.getItem("resolves")
    ? JSON.parse(localStorage.getItem("resolves"))
    : [];
};

const setItemTasks = (id) => {
  let tasks = getItemTasks();
  tasks.push(id);
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const setItemResolves = (id) => {
  let resolves = getItemResolves();
  resolves.push(id);
  localStorage.setItem("resolves", JSON.stringify(resolves));
};

const App = ({ promise }) => {
  const data = use(promise);
  const [tasks, setTasks] = useState([]);
  const [resolved, setResolved] = useState([]);
  const [objectArray, setObjectArray] = useState(data);

  const handleClick = (item) => {
    const savedIDs = getItemTasks();
    if (savedIDs.includes(item.id)) {
      toast.info("Task Already Added");
      return;
    }
    item.status = "In Progress";

    setItemTasks(item.id);
    setTasks([...tasks, item]);
    toast.success("Task Added Successfully");
  };

  const handleResolve = (item) => {
    // update in progress tasks section
    let savedTasks = getItemTasks();
    savedTasks = savedTasks.filter((id) => item.id !== id);
    localStorage.setItem("tasks", JSON.stringify(savedTasks));
    setTasks(tasks.filter((e) => e.id !== item.id));

    // update resolved tasks section
    let savedResolves = getItemResolves();
    if (savedResolves.includes(item.id)) {
      toast.info("Task Already Finished");
      setObjectArray(objectArray.filter((element) => element.id !== item.id));
      return;
    }
    setItemResolves(item.id);
    setResolved([...resolved, item]);

    // update data array
    setObjectArray(objectArray.filter((element) => element.id !== item.id));
    toast.success("Task Resolved Successfully");
  };

  useEffect(() => {
    let tasks = getItemTasks();
    let resolves = getItemResolves();
    let newTasks = [];
    let newResolves = [];
    let newObjectArray = [];

    for (let id of tasks) {
      newTasks.push(data.find((item) => item.id === id));
    }
    for (let id of resolves) {
      newResolves.push(data.find((item) => item.id === id));
    }

    data.map((item) => {
      if (!resolves.includes(item.id)) newObjectArray.push(item);
    });

    setResolved(newResolves);
    setTasks(newTasks);
    setObjectArray(newObjectArray);
  }, [data]);

  return (
    <>
      <div className=" space-y-[30px] sm:space-y-[80px]">
        <Navbar />
        <Update resolved={resolved} tasks={tasks} />
        <div className="flex flex-col gap-[40px] sm:grid sm:grid-cols-9 bg-base-200 section">
          <CardContainer objectArray={objectArray} handleClick={handleClick} />
          <Tasks
            tasks={tasks}
            handleResolve={handleResolve}
            resolved={resolved}
          />
        </div>
        <Footer />
      </div>
      <ToastContainer
        position="bottom-center"
        autoClose={3000}
        hideProgressBar={true}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
};

export default App;
