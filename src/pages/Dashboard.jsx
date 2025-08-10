import React, { useRef } from "react";
import List from "./List";
import Board from "./Board";
import Aside from "./Aside";
import { Link, Route, Router, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import { userContext } from "./context/Context";
import TaskPopup from "../components/TaskPopup";
import LoginForm from "../components/LoginForm";
import SignUpForm from "../components/SignUpForm";
import AuthDemo from "../components/AuthDemo";
import useUser from "../hooks/useUser";
import Userpopup from "../components/Userpopup";

function Dashboard() {
  const { user, userpopup, setUserpopup } = useUser();
  // const [activeid, setActiveid] = useState(1);
  const [activeid, setActiveid] = useState(() => {
    try {
      const savetaskid = localStorage.getItem("activeid");
      if (!savetaskid || savetaskid === "undefined") return null;
      return JSON.parse(savetaskid);
    } catch (e) {
      console.error("Error parsing 'taskid' from localStorage:", e);
      return null;
    }
  });

  const [listinput, setListinput] = useState({ task: "" });
  const [selectdate, setSelectdate] = useState("");
  const [priority, setPriority] = useState("");
  const [popuphandle, setPopuphandle] = useState("");
  const [activetaskid, setActivetaskid] = useState(1);

  const [subtaskid, setsubtaskid] = useState(null);
  const [popup, setpopup] = useState(false);
  const [taskid, setTaskid] = useState(() => {
    try {
      const savetaskid = localStorage.getItem("taskid");
      if (!savetaskid || savetaskid === "undefined") return null;
      return JSON.parse(savetaskid);
    } catch (e) {
      console.error("Error parsing 'taskid' from localStorage:", e);
      return null;
    }
  });

  const [delepopup, setDelepopup] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const [list, setList] = useState([
    {
      id: 1,
      projname: "Mainwebsite",
      lists: [
        {
          id: 1,
          name: "Todo List",
          tasks: [
            {
              id: 1,
              taskname: "Todo",
              subtasks: [
                // {
                //   id: 1,
                //   loginids: [{ loginid: user.id }],
                //   members: [],
                //   status: "Todo",
                //   dudate: "2025-07-22",
                //   priority: "Normal",
                //   subtaskname: "Footer",
                // },
                // {
                //   id: 2,
                //   loginids: [{ loginid: user.id }],
                //   members: [],
                //   status: "Todo",
                //   dudate: "2025-05-21",
                //   priority: "Urgent",
                //   subtaskname: "Button",
                // },
              ],
            },
          ],
        },
      ],
    },
  ]);

  useEffect(() => {
    const savedList = localStorage.getItem("taskList");
    if (savedList) {
      setList(JSON.parse(savedList));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("taskList", JSON.stringify(list));
    }
  }, [list]);
  return (
    <>
      <userContext.Provider
        value={{
          subtaskid,
          setsubtaskid,
          list,
          setList,
          activeid,
          setActiveid,
          taskid,
          setTaskid,

          listinput,
          selectdate,
          priority,
          setListinput,
          setPriority,
          setSelectdate,
          popuphandle,
          setPopuphandle,
          activetaskid,
          setActivetaskid,
          popup,
          setpopup,
          delepopup,
          setDelepopup,
        }}
      >
        {popup ? <TaskPopup /> : null}

        <div className=" text-gray-500">
          <div>
            <div className="flex ">
              <Aside list={list} setList={setList} />

              <div className=" bg-gray-950 w-full border-r-2 border-gray-500 ">
                <div className=" text-gray-100 text-xl text-center  border-b-2 border-gray-500 py-2 px-6">
                  <nav className=" ">
                    <div className="flex justify-between ">
                      <div className="">
                        <ul className="flex  gap-40 justify-between text-center">
                          <li>
                            <Link to="/">List</Link>
                          </li>
                          <li>
                            <Link to="/Board">Board</Link>
                          </li>
                          <li>View</li>
                        </ul>
                      </div>
                      <div>
                        <div
                          className="bg-blue-700 px-3 py-1 rounded-full text-center cursor-pointer"
                          onClick={() =>
                            setUserpopup(userpopup === false ? true : false)
                          }
                        >
                          <p>
                            <span>{user.username.charAt(0)}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </nav>
                </div>
                {userpopup ? <Userpopup /> : null}

                {/* <LoginForm /> */}
                {/* <SignUpForm /> */}
                {/* <AuthDemo /> */}

                <Routes>
                  <Route path="/" element={<List />} />
                  <Route path="/Board" element={<Board />} />
                </Routes>
              </div>
            </div>
          </div>
        </div>
      </userContext.Provider>
    </>
  );
}

export default Dashboard;
