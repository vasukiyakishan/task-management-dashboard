import React, { useContext, useState, useRef, useEffect } from "react";

import { userContext } from "./context/Context";
// import Userpopup from "../components/Userpopup";
import Userpopup from "../components/userpopup";
import useUser from "../hooks/useUser";

// import * as React from "react";
// import List from "@mui/material/List";

import Box from "@mui/material/Box";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { FixedSizeList } from "react-window";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";

function List() {
  const {
    list,
    activeid,
    setList,
    listinput,
    selectdate,
    priority,
    setListinput,
    setPriority,
    setSelectdate,
    activetaskid,
    setActivetaskid,
    subtaskid,
    setsubtaskid,
    popup,
    setpopup,
    taskid,
    setTaskid,
    delepopup,
    setDelepopup,
  } = useContext(userContext);
  const { user, signupuser } = useUser();

  const [visibleindex, setVisibleindex] = useState(null);

  const [deletePopupId, setDeletePopupId] = useState(null);
  const [isEditing, setIsEditing] = useState(null);
  const [memberspopup, setMemberspopup] = useState(false);
  const [memeberid, setMemberId] = useState(null);
  const [assignid, setAssignid] = useState(null);
  const [assign, setAssign] = useState(null);
  const [boader, setboader] = useState([]);
  const [finduser, serFinduser] = useState("");
  const [searchresult, setSearchresult] = useState(signupuser);
  const [priorityid, setPriorityid] = useState(null);
  const [prioritypopup, setPrioritypopup] = useState(null);
  const [statuspopup, setStatuspopup] = useState(null);
  const [statusid, setStatusid] = useState(null);
  const [showdate, setShowdate] = useState(false);

  const userpriority = ["Normal", "Urgent", "High", "Low"];
  const prioritycolor = ["blue", "red", "yellow", "gray"];
  const userstatus = ["Todo", "Process", "Completed"];

  const inputRef = useRef(null);
  const openRef = useRef(null);

  const [selectedDate, setSelectedDate] = React.useState(dayjs());

  // const handleDateChange = (newValue) => {
  //   setMemberId(null);
  //   setSelectedDate(newValue);
  //   console.log("Clicked Date:", newValue.format("YYYY-MM-DD"));
  // };

  useEffect(() => {
    const handleOutside = (event) => {
      if (openRef.current && !openRef.current.contains(event.target)) {
        setDeletePopupId(false);
        setMemberspopup(false);
        setPrioritypopup(false);
        setStatuspopup(false);
        setShowdate(false);
      }
    };

    if (delepopup || prioritypopup || memberspopup || statuspopup || showdate) {
      document.addEventListener("mousedown", handleOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutside);
    };
  });

  const handlepopup = () => {
    setpopup(true);
  };

  const handdleinput = (e) => {
    // e.preventDefault();
    if (!listinput.task.trim()) return;

    const upadateddata = list.map((proj) =>
      proj.id === activeid
        ? {
            ...proj,
            lists: proj.lists.map((items) =>
              items.id === taskid
                ? {
                    ...items,
                    tasks: items.tasks.map((item) =>
                      item.id === activetaskid
                        ? {
                            ...item,
                            subtasks: [
                              ...item.subtasks,
                              {
                                id: Date.now(),
                                status: item.taskname,
                                dudate: selectdate,
                                priority: priority,
                                subtaskname: listinput.task,
                                loginids: [{ loginid: user.id }],
                                members: [],
                              },
                            ],
                          }
                        : item
                    ),
                  }
                : items
            ),
          }
        : proj
    );

    setList(upadateddata);

    setListinput({ task: "" });
    setPriority("");
    setSelectdate("");
  };

  const handdledelete = () => {
    const upadateddata = list.map((proj) =>
      proj.id === activeid
        ? {
            ...proj,
            lists: proj.lists.map((items) =>
              items.id === taskid
                ? {
                    ...items,
                    tasks: items.tasks.map((item) =>
                      item.id === activetaskid
                        ? {
                            ...item,
                            subtasks: item.subtasks.filter(
                              (newitem) => newitem.id !== deletePopupId
                            ),
                          }
                        : item
                    ),
                  }
                : items
            ),
          }
        : proj
    );
    setList(upadateddata);
  };

  const handleDateChange = (taskIndex, itemsid, newDate) => {
    setSelectedDate(newDate);
    setMemberId(null);
    setShowdate(false);
    const upadateddata = list.map(
      (proj) =>
        // proj.id === activeid
        //   ?
        ({
          ...proj,
          lists: proj.lists.map((items) => ({
            ...items,
            tasks: items.tasks.map((item) => ({
              ...item,
              subtasks: item.subtasks.map((subitems, i) =>
                subitems.id === taskIndex
                  ? {
                      ...subitems,
                      dudate: newDate.format("YYYY-MM-DD"),
                    }
                  : subitems
              ),
            })),
          })),
        })
      // : proj
    );

    setList(upadateddata);
  };

  const handlePriorityChange = (taskIndex, itemsid, newPriority) => {
    const upadateddata = list.map((proj) =>
      proj.id === activeid
        ? {
            ...proj,
            lists: proj.lists.map((items) => ({
              ...items,
              tasks: items.tasks.map((item, i) =>
                item.id === itemsid
                  ? {
                      ...item,
                      subtasks: item.subtasks.map((subitems, i) =>
                        subitems.id === taskIndex
                          ? {
                              ...subitems,
                              priority: newPriority,
                            }
                          : subitems
                      ),
                    }
                  : item
              ),
            })),
          }
        : proj
    );

    setList(upadateddata);
  };

  const handlemembers = (taskIndex, itemsid, newmember, userid) => {
    const updateddata = list.map((proj) =>
      proj.id === activeid
        ? {
            ...proj,
            lists: proj.lists.map((items) => ({
              ...items,
              tasks: items.tasks.map((item) =>
                item.id === itemsid
                  ? {
                      ...item,
                      subtasks: item.subtasks.map((subitems) => {
                        if (subitems.id === taskIndex) {
                          const memberExists = subitems.members.some(
                            (m) => m.memberid === userid
                          );
                          const updatedLoginIds = [
                            { loginid: userid },
                            ...subitems.loginids.filter(
                              (ms) => ms.loginid !== userid
                            ),
                          ];

                          return {
                            ...subitems,
                            members: memberExists
                              ? subitems.members.filter(
                                  (m) => m.memberid !== userid
                                )
                              : [
                                  ...subitems.members,
                                  { member: newmember, memberid: userid },
                                ],
                            loginids: memberExists
                              ? updatedLoginIds
                              : [...subitems.loginids, { loginid: userid }],
                          };
                        }
                        return subitems;
                      }),
                    }
                  : item
              ),
            })),
          }
        : proj
    );

    setList(updateddata);
  };

  const handleEditClick = (id) => {
    setIsEditing(id);
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current.selectionStart = inputRef.current.selectionEnd =
        inputRef.current.value.length;
    }, 0);
  };

  const handleEdite = (subtaskId, taskId, newPriority) => {
    const updatedData = list.map((proj) =>
      proj.id === activeid
        ? {
            ...proj,
            lists: proj.lists.map((listItem) => ({
              ...listItem,
              tasks: listItem.tasks.map((task) => ({
                ...task,
                subtasks: task.subtasks.map((subtask) =>
                  subtask.id === subtaskId
                    ? {
                        ...subtask,
                        subtaskname: newPriority,
                      }
                    : subtask
                ),
              })),
            })),
          }
        : proj
    );

    setList(updatedData);
  };

  const handlekeyDown = (e) => {
    if (e.key === "Enter") {
      setIsEditing(null);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;

    const result = signupuser.filter((val) =>
      val.username.toLowerCase().includes(value.toLowerCase())
    );

    setSearchresult(result);
  };

  const handleStatus = (taskname, i, newStatus) => {
    const updatedData = list.map((proj) =>
      proj.id === activeid
        ? {
            ...proj,
            lists: proj.lists.map((listItem) => {
              let movedSubtask = null;

              const updatedTasks = listItem.tasks.map((task) => {
                if (task.taskname === taskname) {
                  const updatedSubtasks = task.subtasks.filter(
                    (subtask, index) => {
                      if (index === i) {
                        movedSubtask = { ...subtask, status: newStatus };
                        return false;
                      }
                      return true;
                    }
                  );
                  return { ...task, subtasks: updatedSubtasks };
                }
                return task;
              });

              if (!movedSubtask) return listItem;

              const targetTaskExists = updatedTasks.some(
                (task) => task.taskname === newStatus
              );

              let finalTasks;
              if (targetTaskExists) {
                finalTasks = updatedTasks.map((task) =>
                  task.taskname === newStatus
                    ? {
                        ...task,
                        subtasks: [...task.subtasks, movedSubtask],
                      }
                    : task
                );
              } else {
                finalTasks = [
                  ...updatedTasks,
                  {
                    id: Date.now(),
                    taskname: newStatus,
                    subtasks: [movedSubtask],
                  },
                ];
              }

              return { ...listItem, tasks: finalTasks };
            }),
          }
        : proj
    );

    setList(updatedData);
  };
  const handlepriority = (user, id) => {
    setPriority(user);
  };

  return (
    <>
      {list.map((proj, i) =>
        activeid === proj.id
          ? proj.lists.map((tasks) =>
              tasks.id === taskid ? (
                <div className="px-5 " key={proj.id}>
                  <ul className="flex gap-3"></ul>

                  {tasks.tasks.map((item, i) => (
                    <div className="mt-10 " key={i}>
                      <table className="w-full border-separate ">
                        <thead>
                          <tr className=" text-left">
                            <th className="py-2">
                              <div
                                className={
                                  item.taskname === "Todo"
                                    ? "bg-gray-600 w-25 rounded text-white flex gap-2 px-2"
                                    : item.taskname === "Process"
                                    ? "bg-blue-500 w-25 rounded  flex gap-2 px-2 text-white"
                                    : item.taskname === "Completed"
                                    ? "bg-green-500 w-32 rounded text-white flex gap-2 px-2"
                                    : ""
                                }
                              >
                                <span>
                                  {item.taskname === "Todo" ? (
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      stroke-width="2"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                      class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted"
                                      className="w-5"
                                    >
                                      <path
                                        stroke="none"
                                        d="M0 0h24v24H0z"
                                        fill="none"
                                      />
                                      <path d="M7.5 4.21l0 .01" />
                                      <path d="M4.21 7.5l0 .01" />
                                      <path d="M3 12l0 .01" />
                                      <path d="M4.21 16.5l0 .01" />
                                      <path d="M7.5 19.79l0 .01" />
                                      <path d="M12 21l0 .01" />
                                      <path d="M16.5 19.79l0 .01" />
                                      <path d="M19.79 16.5l0 .01" />
                                      <path d="M21 12l0 .01" />
                                      <path d="M19.79 7.5l0 .01" />
                                      <path d="M16.5 4.21l0 .01" />
                                      <path d="M12 3l0 .01" />
                                    </svg>
                                  ) : null}

                                  {item.taskname === "Process" ? (
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      stroke-width="2"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                      class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-p"
                                      className="w-5"
                                    >
                                      <path
                                        stroke="none"
                                        d="M0 0h24v24H0z"
                                        fill="none"
                                      />
                                      <path d="M10 12h2a2 2 0 1 0 0 -4h-2v8" />
                                      <path d="M7.5 4.21v.01" />
                                      <path d="M4.21 7.5v.01" />
                                      <path d="M3 12v.01" />
                                      <path d="M4.21 16.5v.01" />
                                      <path d="M7.5 19.79v.01" />
                                      <path d="M12 21v.01" />
                                      <path d="M16.5 19.79v.01" />
                                      <path d="M19.79 16.5v.01" />
                                      <path d="M21 12v.01" />
                                      <path d="M19.79 7.5v.01" />
                                      <path d="M16.5 4.21v.01" />
                                      <path d="M12 3v.01" />
                                    </svg>
                                  ) : null}
                                  {item.taskname === "Completed" ? (
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      stroke-width="2"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                      class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-c"
                                      className="w-5"
                                    >
                                      <path
                                        stroke="none"
                                        d="M0 0h24v24H0z"
                                        fill="none"
                                      />
                                      <path d="M14 10a2 2 0 1 0 -4 0v4a2 2 0 1 0 4 0" />
                                      <path d="M7.5 4.21v.01" />
                                      <path d="M4.21 7.5v.01" />
                                      <path d="M3 12v.01" />
                                      <path d="M4.21 16.5v.01" />
                                      <path d="M7.5 19.79v.01" />
                                      <path d="M12 21v.01" />
                                      <path d="M16.5 19.79v.01" />
                                      <path d="M19.79 16.5v.01" />
                                      <path d="M21 12v.01" />
                                      <path d="M19.79 7.5v.01" />
                                      <path d="M16.5 4.21v.01" />
                                      <path d="M12 3v.01" />
                                    </svg>
                                  ) : null}
                                </span>
                                <div> {item.taskname}</div>
                              </div>
                            </th>
                            <th className="py-2">Assignee</th>
                            <th className="py-2">Due date</th>
                            <th className="py-2">Priority</th>
                            <th>status</th>
                            <th className="py-2">
                              <span className="cursor-pointer inline-block ms-5">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="icon icon-tabler icons-tabler-outline icon-tabler-circle-plus"
                                >
                                  <path
                                    stroke="none"
                                    d="M0 0h24v24H0z"
                                    fill="none"
                                  />
                                  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
                                  <path d="M9 12h6" />
                                  <path d="M12 9v6" />
                                </svg>
                              </span>
                            </th>
                            <th></th>
                          </tr>
                        </thead>

                        <tbody>
                          {item.subtasks.map((subitem, subindex) => {
                            const isAssignedToCurrentUser =
                              subitem.loginids.some(
                                (val) => val.loginid === user.id
                              );

                            if (!isAssignedToCurrentUser) return null;

                            return (
                              <tr
                                key={subindex}
                                onClick={() => setsubtaskid(subitem.id)}
                                className="border-t-2 border border-gray-500 hover:bg-gray-900 text-gray-400 "
                              >
                                <td
                                  className="flex gap-3 items-center border-t-1 border-gray-700 p-1 
                             group
                                relative"
                                >
                                  <input
                                    className={" outline-none px-2 "}
                                    placeholder="Enter task here"
                                    type="text"
                                    onChange={(e) =>
                                      handleEdite(subitem.id, i, e.target.value)
                                    }
                                    onKeyDown={handlekeyDown}
                                    readOnly={isEditing !== subitem.id}
                                    ref={
                                      isEditing === subitem.id ? inputRef : null
                                    }
                                    value={subitem.subtaskname}
                                    onClick={handlepopup}
                                  />
                                  <span
                                    onClick={() => handleEditClick(subitem.id)}
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      viewBox="0 0 576 512"
                                      className="w-5 h-5 cursor-pointer hidden absolute top-2 group-hover:inline transition"
                                      fill="currentColor "
                                    >
                                      <path d="M402.6 83.2l90.2 90.2c3.8 3.8 3.8 10 0 13.8L274.4 405.6l-92.8 10.3c-12.4 1.4-22.9-9.1-21.5-21.5l10.3-92.8L388.8 83.2c3.8-3.8 10-3.8 13.8 0zm162-22.9l-48.8-48.8c-15.2-15.2-39.9-15.2-55.2 0l-35.4 35.4c-3.8 3.8-3.8 10 0 13.8l90.2 90.2c3.8 3.8 10 3.8 13.8 0l35.4-35.4c15.2-15.3 15.2-40 0-55.2zM384 346.2V448H64V128h229.8c3.2 0 6.2-1.3 8.5-3.5l40-40c7.6-7.6 2.2-20.5-8.5-20.5H48C21.5 64 0 85.5 0 112v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V306.2c0-10.7-12.9-16-20.5-8.5l-40 40c-2.2 2.3-3.5 5.3-3.5 8.5z" />
                                    </svg>
                                  </span>
                                </td>
                                <td className="relative border-t-1 border-gray-700 p-1 hover:border-x">
                                  <div
                                    className="flex    cursor-pointer "
                                    onClick={() => {
                                      setMemberId(
                                        memeberid === subitem.id
                                          ? null
                                          : subitem.id
                                      );
                                      // setAssignid(null);
                                      setMemberspopup(true);
                                      setShowdate(false);
                                    }}
                                  >
                                    {subitem.members.length === 0 ? (
                                      <a>
                                        <span>
                                          <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="2"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            class="icon icon-tabler icons-tabler-outline icon-tabler-user-plus"
                                          >
                                            <path
                                              stroke="none"
                                              d="M0 0h24v24H0z"
                                              fill="none"
                                            />
                                            <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
                                            <path d="M16 19h6" />
                                            <path d="M19 16v6" />
                                            <path d="M6 21v-2a4 4 0 0 1 4 -4h4" />
                                          </svg>
                                        </span>
                                      </a>
                                    ) : (
                                      subitem.members.map((val) => (
                                        <div
                                          className="bg-blue-700 px-3 py-1 w-8 text-white rounded-full text-center rounded-2xl cursor-pointer"
                                          onClick={() => {
                                            setMemberId(
                                              memeberid === subitem.id
                                                ? null
                                                : subitem.id
                                            );
                                            setAssignid(null);
                                            setMemberspopup(true);
                                          }}
                                        >
                                          <span>{val.member?.charAt(0)}</span>
                                        </div>
                                      ))
                                    )}
                                  </div>
                                  {memeberid === subitem.id && memberspopup ? (
                                    <Box
                                      sx={{
                                        width: "100%",
                                        minWidth: 390,
                                        bgcolor: "#132448",
                                        position: "absolute",
                                        color: "white",
                                        zIndex: 50,
                                        borderRadius: "20px",
                                        overflowY: "auto",
                                      }}
                                      className="pt-5"
                                    >
                                      <div ref={openRef}>
                                        <div className="flex mx-5 gap-3 mb-3 border rounded-lg items-center px-3">
                                          <span>
                                            <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              width="24"
                                              height="24"
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke="currentColor"
                                              stroke-width="2"
                                              stroke-linecap="round"
                                              stroke-linejoin="round"
                                              class="icon icon-tabler icons-tabler-outline icon-tabler-search"
                                            >
                                              <path
                                                stroke="none"
                                                d="M0 0h24v24H0z"
                                                fill="none"
                                              />
                                              <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                                              <path d="M21 21l-6 -6" />
                                            </svg>
                                          </span>
                                          <input
                                            type="text"
                                            placeholder="search here"
                                            className="outline-none   p-1 rounded-lg"
                                            onChange={(e) => {
                                              handleSearch(e);
                                            }}
                                          />
                                        </div>

                                        <FixedSizeList
                                          height={200}
                                          width={390}
                                          itemSize={46}
                                          itemCount={signupuser.length}
                                          overscanCount={5}
                                          component="div "
                                        >
                                          {({ index, style }) => {
                                            const user = searchresult[index];
                                            if (!user) return null;

                                            return (
                                              <ListItem
                                                style={style}
                                                key={index}
                                                component="div"
                                                disablePadding
                                                className="hover:bg-gray-900 rounded-x "
                                                onClick={() => {
                                                  setAssignid(user.id);
                                                  boader.push(user.id);
                                                  setMemberspopup(false);
                                                  handlemembers(
                                                    subitem.id,
                                                    item.id,
                                                    user.username,
                                                    user.id
                                                  );
                                                  setAssign(subitem.id);
                                                }}
                                              >
                                                <ListItemButton
                                                  sx={{
                                                    display: "flex",
                                                    gap: "16px",
                                                  }}
                                                  className="m-5"
                                                >
                                                  <div className="bg-blue-700 px-3 py-1 text-white rounded-full text-center rounded-2xl">
                                                    <span>
                                                      {user.username.charAt(0)}
                                                    </span>
                                                  </div>
                                                  <ListItemText
                                                    primary={user.username}
                                                  />
                                                </ListItemButton>
                                              </ListItem>
                                            );
                                          }}
                                        </FixedSizeList>
                                      </div>
                                    </Box>
                                  ) : null}
                                </td>
                                <td className="border-t-1 border-gray-700 p-1 hover:border-x relative">
                                  <div
                                    className="flex gap-3 cursor-pointer "
                                    onClick={() => {
                                      setShowdate(true);
                                      setMemberId(subitem.id);
                                      setMemberspopup(false);
                                    }}
                                  >
                                    <span>
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        class="icon icon-tabler icons-tabler-outline icon-tabler-calendar-plus"
                                      >
                                        <path
                                          stroke="none"
                                          d="M0 0h24v24H0z"
                                          fill="none"
                                        />
                                        <path d="M12.5 21h-6.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v5" />
                                        <path d="M16 3v4" />
                                        <path d="M8 3v4" />
                                        <path d="M4 11h16" />
                                        <path d="M16 19h6" />
                                        <path d="M19 16v6" />
                                      </svg>
                                    </span>
                                    <span>{subitem.dudate}</span>
                                  </div>
                                  {memeberid === subitem.id && showdate ? (
                                    <div ref={openRef}>
                                      <LocalizationProvider
                                        dateAdapter={AdapterDayjs}
                                      >
                                        <DateCalendar
                                          value={selectedDate}
                                          // onChange={handleDateChange}
                                          onChange={(e) =>
                                            handleDateChange(subitem.id, i, e)
                                          }
                                          showDaysOutsideCurrentMonth
                                          fixedWeekNumber={6}
                                          className="bg-gray-700 z-50 rounded-xl absolute w-10 -left-5"
                                        />
                                      </LocalizationProvider>
                                    </div>
                                  ) : null}
                                </td>
                                <td className="border-t-1 border-gray-700  hover:border-x cursor-pointer   relative">
                                  <div>
                                    <div
                                      className="flex gap-6 cursor-pointer"
                                      onClick={() => {
                                        setPrioritypopup(true);
                                        setPriorityid(subitem.id);
                                      }}
                                    >
                                      {" "}
                                      <div>
                                        <a>
                                          <span>
                                            <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              width="24"
                                              height="24"
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke={
                                                subitem.priority === "Urgent"
                                                  ? "red"
                                                  : subitem.priority === "High"
                                                  ? "yellow"
                                                  : subitem.priority === "Low"
                                                  ? "gray"
                                                  : "blue"
                                              }
                                              stroke-width="2"
                                              stroke-linecap="round"
                                              stroke-linejoin="round"
                                              class="icon icon-tabler icons-tabler-outline icon-tabler-flag-3"
                                            >
                                              <path
                                                stroke="none"
                                                d="M0 0h24v24H0z"
                                                fill="none"
                                              />
                                              <path d="M5 14h14l-4.5 -4.5l4.5 -4.5h-14v16" />
                                            </svg>
                                          </span>
                                        </a>
                                      </div>
                                      <span>
                                        {" "}
                                        {subitem.priority !== ""
                                          ? subitem.priority
                                          : "Noramal"}
                                      </span>
                                    </div>

                                    {priorityid === subitem.id &&
                                    prioritypopup ? (
                                      <Box
                                        sx={{
                                          width: "100%",
                                          maxWidth: 300,
                                          bgcolor: "#132448",
                                          position: "absolute",
                                          color: "white",
                                          zIndex: 50,
                                          borderRadius: "20px",
                                          // overflowY: "auto",
                                        }}
                                        className="pt-5 left-0 top-10"
                                      >
                                        <div ref={openRef}>
                                          <FixedSizeList
                                            height={200}
                                            sx={{ width: "100%" }}
                                            itemSize={46}
                                            itemCount={userpriority.length}
                                            overscanCount={5}
                                            component="div "
                                          >
                                            {({ index, style }) => {
                                              const user = userpriority[index];
                                              console.log(user);
                                              const color =
                                                prioritycolor[index];

                                              if (!user) return null;

                                              return (
                                                <ListItem
                                                  style={style}
                                                  key={index}
                                                  component="div"
                                                  sx={{ width: "100%" }}
                                                  disablePadding
                                                  className="hover:bg-gray-900 rounded-x "
                                                  onClick={() => {
                                                    handlePriorityChange(
                                                      subitem.id,
                                                      item.id,
                                                      user
                                                    );
                                                  }}
                                                >
                                                  <ListItemButton
                                                    sx={{
                                                      display: "flex",
                                                      gap: "16px",
                                                    }}
                                                    className="m-5"
                                                    onClick={() => {
                                                      setPrioritypopup(false);
                                                    }}
                                                  >
                                                    <div>
                                                      <span>
                                                        <svg
                                                          xmlns="http://www.w3.org/2000/svg"
                                                          width="24"
                                                          height="24"
                                                          viewBox="0 0 24 24"
                                                          fill="none"
                                                          stroke={`${color}`}
                                                          stroke-width="2"
                                                          stroke-linecap="round"
                                                          stroke-linejoin="round"
                                                          class="icon icon-tabler icons-tabler-outline icon-tabler-flag"
                                                        >
                                                          <path
                                                            stroke="none"
                                                            d="M0 0h24v24H0z"
                                                            fill="none"
                                                          />
                                                          <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9z" />
                                                          <path d="M5 21v-7" />
                                                        </svg>
                                                      </span>
                                                    </div>
                                                    <ListItemText
                                                      primary={user}
                                                    />
                                                  </ListItemButton>
                                                </ListItem>
                                              );
                                            }}
                                          </FixedSizeList>
                                        </div>
                                      </Box>
                                    ) : null}
                                  </div>
                                </td>
                                <td className="border-t-1 border-gray-700  hover:border-x cursor-pointer   relative">
                                  <div ref={openRef}>
                                    <div
                                      className="flex gap-6 cursor-pointer"
                                      onClick={() => {
                                        setStatuspopup(true);
                                        setStatusid(subitem.id);
                                      }}
                                    >
                                      {" "}
                                      <div
                                        className={
                                          item.taskname === "Todo"
                                            ? "bg-gray-600 w-32 rounded text-white flex gap-2 px-2"
                                            : item.taskname === "Process"
                                            ? "bg-blue-500 w-32 rounded  flex gap-2 px-2 text-white"
                                            : item.taskname === "Completed"
                                            ? "bg-green-500 w-32 rounded text-white flex gap-2 px-2"
                                            : ""
                                        }
                                      >
                                        <span>
                                          {item.taskname === "Todo" ? (
                                            <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              width="24"
                                              height="24"
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke="currentColor"
                                              stroke-width="2"
                                              stroke-linecap="round"
                                              stroke-linejoin="round"
                                              class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted"
                                              className="w-5"
                                            >
                                              <path
                                                stroke="none"
                                                d="M0 0h24v24H0z"
                                                fill="none"
                                              />
                                              <path d="M7.5 4.21l0 .01" />
                                              <path d="M4.21 7.5l0 .01" />
                                              <path d="M3 12l0 .01" />
                                              <path d="M4.21 16.5l0 .01" />
                                              <path d="M7.5 19.79l0 .01" />
                                              <path d="M12 21l0 .01" />
                                              <path d="M16.5 19.79l0 .01" />
                                              <path d="M19.79 16.5l0 .01" />
                                              <path d="M21 12l0 .01" />
                                              <path d="M19.79 7.5l0 .01" />
                                              <path d="M16.5 4.21l0 .01" />
                                              <path d="M12 3l0 .01" />
                                            </svg>
                                          ) : null}

                                          {item.taskname === "Process" ? (
                                            <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              width="24"
                                              height="24"
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke="currentColor"
                                              stroke-width="2"
                                              stroke-linecap="round"
                                              stroke-linejoin="round"
                                              class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-p"
                                              className="w-5"
                                            >
                                              <path
                                                stroke="none"
                                                d="M0 0h24v24H0z"
                                                fill="none"
                                              />
                                              <path d="M10 12h2a2 2 0 1 0 0 -4h-2v8" />
                                              <path d="M7.5 4.21v.01" />
                                              <path d="M4.21 7.5v.01" />
                                              <path d="M3 12v.01" />
                                              <path d="M4.21 16.5v.01" />
                                              <path d="M7.5 19.79v.01" />
                                              <path d="M12 21v.01" />
                                              <path d="M16.5 19.79v.01" />
                                              <path d="M19.79 16.5v.01" />
                                              <path d="M21 12v.01" />
                                              <path d="M19.79 7.5v.01" />
                                              <path d="M16.5 4.21v.01" />
                                              <path d="M12 3v.01" />
                                            </svg>
                                          ) : null}
                                          {item.taskname === "Completed" ? (
                                            <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              width="24"
                                              height="24"
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke="currentColor"
                                              stroke-width="2"
                                              stroke-linecap="round"
                                              stroke-linejoin="round"
                                              class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-c"
                                              className="w-5"
                                            >
                                              <path
                                                stroke="none"
                                                d="M0 0h24v24H0z"
                                                fill="none"
                                              />
                                              <path d="M14 10a2 2 0 1 0 -4 0v4a2 2 0 1 0 4 0" />
                                              <path d="M7.5 4.21v.01" />
                                              <path d="M4.21 7.5v.01" />
                                              <path d="M3 12v.01" />
                                              <path d="M4.21 16.5v.01" />
                                              <path d="M7.5 19.79v.01" />
                                              <path d="M12 21v.01" />
                                              <path d="M16.5 19.79v.01" />
                                              <path d="M19.79 16.5v.01" />
                                              <path d="M21 12v.01" />
                                              <path d="M19.79 7.5v.01" />
                                              <path d="M16.5 4.21v.01" />
                                              <path d="M12 3v.01" />
                                            </svg>
                                          ) : null}
                                        </span>
                                        <div> {item.taskname}</div>
                                      </div>
                                    </div>

                                    {statusid === subitem.id && statuspopup ? (
                                      <Box
                                        sx={{
                                          width: "100%",
                                          maxWidth: 300,
                                          bgcolor: "#132448",
                                          position: "absolute",
                                          color: "white",
                                          zIndex: 50,
                                          borderRadius: "20px",
                                          // overflowY: "auto",
                                        }}
                                        className="pt-5 left-0 top-10"
                                      >
                                        <div ref={openRef}>
                                          <FixedSizeList
                                            height={150}
                                            itemSize={46}
                                            itemCount={userstatus.length}
                                            overscanCount={5}
                                            component="div "
                                            sx={{ width: "100%" }}
                                          >
                                            {({ index, style }) => {
                                              const user = userstatus[index];
                                              console.log(user);

                                              const color =
                                                prioritycolor[index];

                                              if (!user) return null;

                                              return (
                                                <ListItem
                                                  style={style}
                                                  key={index}
                                                  component="div"
                                                  sx={{ width: "100%" }}
                                                  disablePadding
                                                  className="hover:bg-gray-900 rounded-x "
                                                  onClick={() => {
                                                    handleStatus(
                                                      item.taskname,
                                                      subindex,
                                                      user
                                                    );
                                                  }}
                                                >
                                                  <ListItemButton
                                                    sx={{
                                                      display: "flex ",
                                                      alignItems: "center",
                                                      justifyContent: "center",
                                                      gap: "16px",
                                                    }}
                                                    className="m-5"
                                                    onClick={() => {
                                                      setStatuspopup(false);
                                                    }}
                                                  >
                                                    {/* <ListItemText
                                                      primary={user}
                                                    /> */}
                                                    <div
                                                      className={
                                                        user === "Todo"
                                                          ? "bg-gray-600 w-32 rounded text-white flex gap-2 px-2"
                                                          : user === "Process"
                                                          ? "bg-blue-500 w-32 rounded  flex gap-2 px-2 text-white"
                                                          : user === "Completed"
                                                          ? "bg-green-500 w-32 rounded text-white flex gap-2 px-2"
                                                          : ""
                                                      }
                                                    >
                                                      <span>
                                                        {item.taskname ===
                                                        "Todo" ? (
                                                          <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="24"
                                                            height="24"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            stroke-width="2"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                            class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted"
                                                            className="w-5"
                                                          >
                                                            <path
                                                              stroke="none"
                                                              d="M0 0h24v24H0z"
                                                              fill="none"
                                                            />
                                                            <path d="M7.5 4.21l0 .01" />
                                                            <path d="M4.21 7.5l0 .01" />
                                                            <path d="M3 12l0 .01" />
                                                            <path d="M4.21 16.5l0 .01" />
                                                            <path d="M7.5 19.79l0 .01" />
                                                            <path d="M12 21l0 .01" />
                                                            <path d="M16.5 19.79l0 .01" />
                                                            <path d="M19.79 16.5l0 .01" />
                                                            <path d="M21 12l0 .01" />
                                                            <path d="M19.79 7.5l0 .01" />
                                                            <path d="M16.5 4.21l0 .01" />
                                                            <path d="M12 3l0 .01" />
                                                          </svg>
                                                        ) : null}

                                                        {item.taskname ===
                                                        "Process" ? (
                                                          <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="24"
                                                            height="24"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            stroke-width="2"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                            class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-p"
                                                            className="w-5"
                                                          >
                                                            <path
                                                              stroke="none"
                                                              d="M0 0h24v24H0z"
                                                              fill="none"
                                                            />
                                                            <path d="M10 12h2a2 2 0 1 0 0 -4h-2v8" />
                                                            <path d="M7.5 4.21v.01" />
                                                            <path d="M4.21 7.5v.01" />
                                                            <path d="M3 12v.01" />
                                                            <path d="M4.21 16.5v.01" />
                                                            <path d="M7.5 19.79v.01" />
                                                            <path d="M12 21v.01" />
                                                            <path d="M16.5 19.79v.01" />
                                                            <path d="M19.79 16.5v.01" />
                                                            <path d="M21 12v.01" />
                                                            <path d="M19.79 7.5v.01" />
                                                            <path d="M16.5 4.21v.01" />
                                                            <path d="M12 3v.01" />
                                                          </svg>
                                                        ) : null}
                                                        {item.taskname ===
                                                        "Completed" ? (
                                                          <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="24"
                                                            height="24"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            stroke-width="2"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                            class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-c"
                                                            className="w-5"
                                                          >
                                                            <path
                                                              stroke="none"
                                                              d="M0 0h24v24H0z"
                                                              fill="none"
                                                            />
                                                            <path d="M14 10a2 2 0 1 0 -4 0v4a2 2 0 1 0 4 0" />
                                                            <path d="M7.5 4.21v.01" />
                                                            <path d="M4.21 7.5v.01" />
                                                            <path d="M3 12v.01" />
                                                            <path d="M4.21 16.5v.01" />
                                                            <path d="M7.5 19.79v.01" />
                                                            <path d="M12 21v.01" />
                                                            <path d="M16.5 19.79v.01" />
                                                            <path d="M19.79 16.5v.01" />
                                                            <path d="M21 12v.01" />
                                                            <path d="M19.79 7.5v.01" />
                                                            <path d="M16.5 4.21v.01" />
                                                            <path d="M12 3v.01" />
                                                          </svg>
                                                        ) : null}
                                                      </span>
                                                      <div> {user}</div>
                                                    </div>
                                                  </ListItemButton>
                                                </ListItem>
                                              );
                                            }}
                                          </FixedSizeList>
                                        </div>
                                      </Box>
                                    ) : null}
                                  </div>
                                </td>
                                <td className="relative border-gray-700 border-t-1 p-1 hover:border-x">
                                  <span
                                    className="cursor-pointer"
                                    onClick={() => {
                                      setDeletePopupId(
                                        deletePopupId === subitem.id
                                          ? null
                                          : subitem.id
                                      );
                                      setDelepopup(true);
                                    }}
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      className="icon icon-tabler icons-tabler-outline icon-tabler-dots ms-5"
                                    >
                                      <path
                                        stroke="none"
                                        d="M0 0h24v24H0z"
                                        fill="none"
                                      />
                                      <path d="M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                                      <path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                                      <path d="M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                                    </svg>
                                  </span>
                                  {deletePopupId === subitem.id &&
                                  deletePopupId ? (
                                    <div
                                      className=" rounded  p-3   absolute z-50 top-8
                                      "
                                      style={{ background: "#132448" }}
                                      ref={openRef}
                                    >
                                      <div className="flex gap-3  ">
                                        <span
                                          className="cursor-pointer"
                                          onClick={() => {
                                            handdledelete();
                                            setActivetaskid(item.id);
                                          }}
                                        >
                                          <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="#FA8072"
                                            stroke-width="2"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            class="icon icon-tabler icons-tabler-outline icon-tabler-trash"
                                            className="w-5"
                                          >
                                            <path
                                              stroke="none"
                                              d="M0 0h24v24H0z"
                                              fill="none"
                                            />
                                            <path d="M4 7l16 0" />
                                            <path d="M10 11l0 6" />
                                            <path d="M14 11l0 6" />
                                            <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                                            <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                                          </svg>
                                        </span>
                                        <h1 className="text-red-300">delete</h1>
                                      </div>
                                    </div>
                                  ) : null}
                                </td>
                              </tr>
                            );
                          })}

                          <tr className="hover:bg-gray-900">
                            <td className="flex gap-3 items-center hover:border-x  border-gray-700 border-t-1 p-1">
                              <input
                                className=" outline-none px-2 py-1 rounded   "
                                placeholder="Enter Task Here"
                                onClick={() => {
                                  setActivetaskid(item.id);
                                }}
                                onChange={(e) =>
                                  setListinput({
                                    ...listinput,
                                    task: e.target.value,
                                  })
                                }
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    handdleinput(e);
                                  }
                                }}
                                value={
                                  item.id === activetaskid
                                    ? listinput.task
                                    : null
                                }
                              />
                            </td>

                            <td className="border-t-1 border-gray-700 hover:border-x p-1">
                              <a className="cursor-pointer">
                                <span>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    class="icon icon-tabler icons-tabler-outline icon-tabler-user-plus"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
                                    <path d="M16 19h6" />
                                    <path d="M19 16v6" />
                                    <path d="M6 21v-2a4 4 0 0 1 4 -4h4" />
                                  </svg>
                                </span>
                              </a>
                            </td>
                            <td className="border-t-1 border-gray-700 hover:border-x p-1">
                              <input
                                type="date"
                                className="outline-none"
                                onChange={(e) => setSelectdate(e.target.value)}
                                value={selectdate}
                              />
                            </td>

                            <td className="border-t-1 border-gray-700 hover:border-x p-1 relative">
                              {/* <div className="flex gap-2">
                                <div>
                                  <a
                                    className="cursor-pointer"
                                    onClick={() => handdleshow(i)}
                                  >
                                    <span>
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        class="icon icon-tabler icons-tabler-outline icon-tabler-flag-3"
                                      >
                                        <path
                                          stroke="none"
                                          d="M0 0h24v24H0z"
                                          fill="none"
                                        />
                                        <path d="M5 14h14l-4.5 -4.5l4.5 -4.5h-14v16" />
                                      </svg>
                                    </span>
                                  </a>
                                </div>

                                <div>
                                  <select
                                    name="cars"
                                    id="cars"
                                    className="bg-gray-900 ps-3 outline-none"
                                    onChange={(e) =>
                                      setPriority(e.target.value)
                                    }
                                    value={priority || "Normal"}
                                  >
                                    <optgroup label="Priority ">
                                      <option value="Urgent">Urgent</option>
                                      <option value="High">High</option>
                                      <option value="Normal">Normal</option>
                                      <option value="Low">Low</option>
                                    </optgroup>
                                  </select>
                                </div>
                              </div> */}
                              <div>
                                <div
                                  className="flex gap-6 cursor-pointer"
                                  onClick={() => {
                                    setPrioritypopup(true);
                                    setPriorityid(item.taskname);
                                  }}
                                >
                                  {" "}
                                  <div>
                                    <a>
                                      <span>
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke={"gray"}
                                          stroke-width="2"
                                          stroke-linecap="round"
                                          stroke-linejoin="round"
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-flag-3"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M5 14h14l-4.5 -4.5l4.5 -4.5h-14v16" />
                                        </svg>
                                      </span>
                                    </a>
                                  </div>
                                  <span>{priority}</span>
                                </div>

                                {priorityid === item.taskname &&
                                prioritypopup ? (
                                  <Box
                                    sx={{
                                      width: "100%",
                                      maxWidth: 300,
                                      bgcolor: "#132448",
                                      position: "absolute",
                                      color: "white",
                                      zIndex: 50,
                                      borderRadius: "20px",
                                      // overflowY: "auto",
                                    }}
                                    className="pt-5 left-0 top-10"
                                  >
                                    <div ref={openRef}>
                                      <FixedSizeList
                                        height={200}
                                        sx={{ width: "100%" }}
                                        itemSize={46}
                                        itemCount={userpriority.length}
                                        overscanCount={5}
                                        component="div "
                                      >
                                        {({ index, style }) => {
                                          const user = userpriority[index];
                                          console.log(user);
                                          const color = prioritycolor[index];

                                          if (!user) return null;

                                          return (
                                            <ListItem
                                              style={style}
                                              key={index}
                                              component="div"
                                              sx={{ width: "100%" }}
                                              disablePadding
                                              className="hover:bg-gray-900 rounded-x "
                                              onClick={() => {
                                                handlepriority(user);
                                              }}
                                            >
                                              <ListItemButton
                                                sx={{
                                                  display: "flex",
                                                  gap: "16px",
                                                }}
                                                className="m-5"
                                                onClick={() => {
                                                  setPrioritypopup(false);
                                                }}
                                              >
                                                <div>
                                                  <span>
                                                    <svg
                                                      xmlns="http://www.w3.org/2000/svg"
                                                      width="24"
                                                      height="24"
                                                      viewBox="0 0 24 24"
                                                      fill="none"
                                                      stroke={`${color}`}
                                                      stroke-width="2"
                                                      stroke-linecap="round"
                                                      stroke-linejoin="round"
                                                      class="icon icon-tabler icons-tabler-outline icon-tabler-flag"
                                                    >
                                                      <path
                                                        stroke="none"
                                                        d="M0 0h24v24H0z"
                                                        fill="none"
                                                      />
                                                      <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9z" />
                                                      <path d="M5 21v-7" />
                                                    </svg>
                                                  </span>
                                                </div>
                                                <ListItemText primary={user} />
                                              </ListItemButton>
                                            </ListItem>
                                          );
                                        }}
                                      </FixedSizeList>
                                    </div>
                                  </Box>
                                ) : null}
                              </div>
                            </td>
                            <td className="border-t-1 border-gray-700  hover:border-x cursor-pointer   relative">
                              <div ref={openRef}>
                                <div
                                  className="flex gap-6 cursor-pointer"
                                  onClick={() => {
                                    setStatuspopup(true);
                                    setStatusid(item.taskname);
                                    // setStatusid(subitem.id);
                                  }}
                                >
                                  {" "}
                                  <div
                                    className={
                                      item.taskname === "Todo"
                                        ? "bg-gray-600 w-32 rounded text-white flex gap-2 px-2"
                                        : item.taskname === "Process"
                                        ? "bg-blue-500 w-32 rounded  flex gap-2 px-2 text-white"
                                        : item.taskname === "Completed"
                                        ? "bg-green-500 w-32 rounded text-white flex gap-2 px-2"
                                        : ""
                                    }
                                  >
                                    <span>
                                      {item.taskname === "Todo" ? (
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          stroke-width="2"
                                          stroke-linecap="round"
                                          stroke-linejoin="round"
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted"
                                          className="w-5"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M7.5 4.21l0 .01" />
                                          <path d="M4.21 7.5l0 .01" />
                                          <path d="M3 12l0 .01" />
                                          <path d="M4.21 16.5l0 .01" />
                                          <path d="M7.5 19.79l0 .01" />
                                          <path d="M12 21l0 .01" />
                                          <path d="M16.5 19.79l0 .01" />
                                          <path d="M19.79 16.5l0 .01" />
                                          <path d="M21 12l0 .01" />
                                          <path d="M19.79 7.5l0 .01" />
                                          <path d="M16.5 4.21l0 .01" />
                                          <path d="M12 3l0 .01" />
                                        </svg>
                                      ) : null}

                                      {item.taskname === "Process" ? (
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          stroke-width="2"
                                          stroke-linecap="round"
                                          stroke-linejoin="round"
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-p"
                                          className="w-5"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M10 12h2a2 2 0 1 0 0 -4h-2v8" />
                                          <path d="M7.5 4.21v.01" />
                                          <path d="M4.21 7.5v.01" />
                                          <path d="M3 12v.01" />
                                          <path d="M4.21 16.5v.01" />
                                          <path d="M7.5 19.79v.01" />
                                          <path d="M12 21v.01" />
                                          <path d="M16.5 19.79v.01" />
                                          <path d="M19.79 16.5v.01" />
                                          <path d="M21 12v.01" />
                                          <path d="M19.79 7.5v.01" />
                                          <path d="M16.5 4.21v.01" />
                                          <path d="M12 3v.01" />
                                        </svg>
                                      ) : null}
                                      {item.taskname === "Completed" ? (
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          stroke-width="2"
                                          stroke-linecap="round"
                                          stroke-linejoin="round"
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-c"
                                          className="w-5"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M14 10a2 2 0 1 0 -4 0v4a2 2 0 1 0 4 0" />
                                          <path d="M7.5 4.21v.01" />
                                          <path d="M4.21 7.5v.01" />
                                          <path d="M3 12v.01" />
                                          <path d="M4.21 16.5v.01" />
                                          <path d="M7.5 19.79v.01" />
                                          <path d="M12 21v.01" />
                                          <path d="M16.5 19.79v.01" />
                                          <path d="M19.79 16.5v.01" />
                                          <path d="M21 12v.01" />
                                          <path d="M19.79 7.5v.01" />
                                          <path d="M16.5 4.21v.01" />
                                          <path d="M12 3v.01" />
                                        </svg>
                                      ) : null}
                                    </span>
                                    <div> {item.taskname}</div>
                                  </div>
                                </div>

                                {statusid === item.taskname && statuspopup ? (
                                  <Box
                                    sx={{
                                      width: "100%",
                                      maxWidth: 300,
                                      bgcolor: "#132448",
                                      position: "absolute",
                                      color: "white",
                                      zIndex: 50,
                                      borderRadius: "20px",
                                      // overflowY: "auto",
                                    }}
                                    className="pt-5 left-0 top-10"
                                  >
                                    <div ref={openRef}>
                                      <FixedSizeList
                                        height={150}
                                        itemSize={46}
                                        itemCount={userstatus.length}
                                        overscanCount={5}
                                        component="div "
                                        sx={{ width: "100%" }}
                                      >
                                        {({ index, style }) => {
                                          const user = userstatus[index];
                                          console.log(user);

                                          const color = prioritycolor[index];

                                          if (!user) return null;

                                          return (
                                            <ListItem
                                              style={style}
                                              key={index}
                                              component="div"
                                              sx={{ width: "100%" }}
                                              disablePadding
                                              className="hover:bg-gray-900 rounded-x "
                                              onClick={() => {
                                                handleStatus(
                                                  item.taskname,
                                                  subindex,
                                                  user
                                                );
                                              }}
                                            >
                                              <ListItemButton
                                                sx={{
                                                  display: "flex ",
                                                  alignItems: "center",
                                                  justifyContent: "center",
                                                  gap: "16px",
                                                }}
                                                className="m-5"
                                                onClick={() => {
                                                  setStatuspopup(false);
                                                }}
                                              >
                                                {/* <ListItemText
                                                      primary={user}
                                                    /> */}
                                                <div
                                                  className={
                                                    user === "Todo"
                                                      ? "bg-gray-600 w-32 rounded text-white flex gap-2 px-2"
                                                      : user === "Process"
                                                      ? "bg-blue-500 w-32 rounded  flex gap-2 px-2 text-white"
                                                      : user === "Completed"
                                                      ? "bg-green-500 w-32 rounded text-white flex gap-2 px-2"
                                                      : ""
                                                  }
                                                >
                                                  <span>
                                                    {item.taskname ===
                                                    "Todo" ? (
                                                      <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        stroke-width="2"
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted"
                                                        className="w-5"
                                                      >
                                                        <path
                                                          stroke="none"
                                                          d="M0 0h24v24H0z"
                                                          fill="none"
                                                        />
                                                        <path d="M7.5 4.21l0 .01" />
                                                        <path d="M4.21 7.5l0 .01" />
                                                        <path d="M3 12l0 .01" />
                                                        <path d="M4.21 16.5l0 .01" />
                                                        <path d="M7.5 19.79l0 .01" />
                                                        <path d="M12 21l0 .01" />
                                                        <path d="M16.5 19.79l0 .01" />
                                                        <path d="M19.79 16.5l0 .01" />
                                                        <path d="M21 12l0 .01" />
                                                        <path d="M19.79 7.5l0 .01" />
                                                        <path d="M16.5 4.21l0 .01" />
                                                        <path d="M12 3l0 .01" />
                                                      </svg>
                                                    ) : null}

                                                    {item.taskname ===
                                                    "Process" ? (
                                                      <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        stroke-width="2"
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-p"
                                                        className="w-5"
                                                      >
                                                        <path
                                                          stroke="none"
                                                          d="M0 0h24v24H0z"
                                                          fill="none"
                                                        />
                                                        <path d="M10 12h2a2 2 0 1 0 0 -4h-2v8" />
                                                        <path d="M7.5 4.21v.01" />
                                                        <path d="M4.21 7.5v.01" />
                                                        <path d="M3 12v.01" />
                                                        <path d="M4.21 16.5v.01" />
                                                        <path d="M7.5 19.79v.01" />
                                                        <path d="M12 21v.01" />
                                                        <path d="M16.5 19.79v.01" />
                                                        <path d="M19.79 16.5v.01" />
                                                        <path d="M21 12v.01" />
                                                        <path d="M19.79 7.5v.01" />
                                                        <path d="M16.5 4.21v.01" />
                                                        <path d="M12 3v.01" />
                                                      </svg>
                                                    ) : null}
                                                    {item.taskname ===
                                                    "Completed" ? (
                                                      <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        stroke-width="2"
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-c"
                                                        className="w-5"
                                                      >
                                                        <path
                                                          stroke="none"
                                                          d="M0 0h24v24H0z"
                                                          fill="none"
                                                        />
                                                        <path d="M14 10a2 2 0 1 0 -4 0v4a2 2 0 1 0 4 0" />
                                                        <path d="M7.5 4.21v.01" />
                                                        <path d="M4.21 7.5v.01" />
                                                        <path d="M3 12v.01" />
                                                        <path d="M4.21 16.5v.01" />
                                                        <path d="M7.5 19.79v.01" />
                                                        <path d="M12 21v.01" />
                                                        <path d="M16.5 19.79v.01" />
                                                        <path d="M19.79 16.5v.01" />
                                                        <path d="M21 12v.01" />
                                                        <path d="M19.79 7.5v.01" />
                                                        <path d="M16.5 4.21v.01" />
                                                        <path d="M12 3v.01" />
                                                      </svg>
                                                    ) : null}
                                                  </span>
                                                  <div> {user}</div>
                                                </div>
                                              </ListItemButton>
                                            </ListItem>
                                          );
                                        }}
                                      </FixedSizeList>
                                    </div>
                                  </Box>
                                ) : null}
                              </div>
                            </td>

                            <td className="border-t-1 border-gray-700 hover:border-x p-1">
                              <button
                                className="px-4 py-1 bg-gray-300 rounded cursor-pointer"
                                onClick={() => handdleinput()}
                              >
                                Save
                              </button>
                            </td>
                            {/* <td className="border-t-1 border-gray-700 hover:border-x"></td> */}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              ) : null
            )
          : null
      )}
    </>
  );
}

export default List;
