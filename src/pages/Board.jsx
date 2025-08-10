import React, { useContext, useState, useRef, useEffect } from "react";
import { userContext } from "./context/Context";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import useUser from "../hooks/useUser";

import Box from "@mui/material/Box";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { FixedSizeList } from "react-window";

function Board() {
  const {
    list,
    setList,
    activeid,
    setActiveid,

    listinput,
    selectdate,
    priority,
    setListinput,
    setPriority,
    setSelectdate,
    activetaskid,
    setActivetaskid,
    taskid,
    setTaskid,
  } = useContext(userContext);
  const { user } = useUser();
  const [draggedItem, setDraggedItem] = useState(null);
  const [isEditing, setIsEditing] = useState(null);
  const userpriority = ["Normal", "Urgent", "High", "Low"];
  const prioritycolor = ["blue", "red", "yellow", "gray"];
  const inputRef = useRef(null);
  const [selectedDate, setSelectedDate] = React.useState(dayjs());
  const [showdate, setShowdate] = useState(false);
  const [showpriority, setShowpriority] = useState(false);
  const [memeberid, setMemberId] = useState(null);
  const [dateid, setDateid] = useState(null);
  const [dragid, setDragid] = useState(null);
  const [inputsByStatus, setInputsByStatus] = useState({
    Todo: "",
    Process: "",
    Completed: "",
  });

  const openRef = useRef(null);
  useEffect(() => {
    const handleOutside = (event) => {
      if (openRef.current && !openRef.current.contains(event.target)) {
        setShowdate(false);
        setShowpriority(false);
      }
    };

    if (showdate || showpriority) {
      document.addEventListener("mousedown", handleOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutside);
    };
  });

  console.log();
  const handleDateChange = (taskIndex, itemsid, newDate) => {
    console.log(newDate.format("YYYY-MM-DD"));
    setSelectedDate(newDate);
    setMemberId(null);
    setShowdate(false);
    console.log(newDate);
    console.log(memeberid);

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

  const handleInput = (status, taskId, e) => {
    e.preventDefault();

    console.log(inputsByStatus[status]);
    const inputValue = inputsByStatus[status];
    if (!inputValue.trim()) return;

    const upadateddata = list.map((proj) =>
      proj.id === activeid
        ? {
            ...proj,
            lists: proj.lists.map((items) => {
              if (items.id != taskid) return items;

              {
                const taskExist = items.tasks.some(
                  (task) => task.taskname === status
                );
                if (
                  (status === "Process" || status === "Completed") &&
                  !taskExist
                ) {
                  return {
                    ...items,
                    tasks: [
                      ...items.tasks,
                      {
                        id: Date.now(),
                        taskname: status,
                        subtasks: [
                          {
                            id: Date.now(),
                            status,
                            dudate: selectdate,
                            priority,
                            subtaskname: inputValue,
                            members: [],
                            loginids: [{ loginid: user.id }],
                          },
                        ],
                      },
                    ],
                  };
                } else {
                  return {
                    ...items,
                    tasks: items.tasks.map((item) =>
                      status === item.taskname
                        ? {
                            ...item,
                            subtasks: [
                              ...item.subtasks,
                              {
                                id: Date.now(),
                                status: status,
                                dudate: selectdate,
                                priority: priority,
                                subtaskname: inputValue,
                                members: [],
                                loginids: [{ loginid: user.id }],
                              },
                            ],
                          }
                        : item
                    ),
                  };
                }
              }
            }),
          }
        : proj
    );

    setList(upadateddata);
    setListinput({ task: "" });
    setPriority("");
    setSelectdate("");
    setInputsByStatus((prev) => ({ ...prev, [status]: "" }));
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

  // const handleDateChange = (taskname, newdate, i) => {
  //   const upadateddata = list.map((proj) =>
  //     proj.id === activeid
  //       ? {
  //           ...proj,
  //           lists: proj.lists.map((items) => ({
  //             ...items,
  //             tasks: items.tasks.map((item) =>
  //               item.taskname === taskname
  //                 ? {
  //                     ...item,
  //                     subtasks: item.subtasks.map((subitems, subitemindex) =>
  //                       subitemindex === i
  //                         ? {
  //                             ...subitems,
  //                             dudate: newdate,
  //                           }
  //                         : subitems
  //                     ),
  //                   }
  //                 : item
  //             ),
  //           })),
  //         }
  //       : proj
  //   );

  //   setList(upadateddata);
  // };

  // const handlePriorityChange = (taskname, newPriority, i) => {
  //   const upadateddata = list.map((proj) =>
  //     proj.id === activeid
  //       ? {
  //           ...proj,
  //           lists: proj.lists.map((items) => ({
  //             ...items,
  //             tasks: items.tasks.map((item) =>
  //               item.taskname === taskname
  //                 ? {
  //                     ...item,
  //                     subtasks: item.subtasks.map((subitems, subitemindex) =>
  //                       subitemindex === i
  //                         ? {
  //                             ...subitems,
  //                             priority: newPriority,
  //                           }
  //                         : subitems
  //                     ),
  //                   }
  //                 : item
  //             ),
  //           })),
  //         }
  //       : proj
  //   );
  //   setList(upadateddata);
  // };

  const handleComplete = (taskname, i) => {
    const updatedData = list.map((proj) =>
      proj.id === activeid
        ? {
            ...proj,
            lists: proj.lists.map((items) => {
              let completedTask = items.tasks.find(
                (task) => task.taskname === "Completed"
              );

              if (!completedTask) {
                completedTask = {
                  id: Date.now(),
                  taskname: "Completed",
                  subtasks: [],
                };
                items.tasks.push(completedTask);
              }

              return {
                ...items,
                tasks: items.tasks.map((item) => {
                  if (item.taskname === taskname) {
                    const updatedSubtasks = [...item.subtasks];
                    const completedSubtask = {
                      ...updatedSubtasks[i],
                      status: "Completed",
                    };

                    updatedSubtasks.splice(i, 1);

                    completedTask.subtasks.push(completedSubtask);

                    return {
                      ...item,
                      subtasks: updatedSubtasks,
                    };
                  }

                  if (item.taskname === "Completed") {
                    return completedTask;
                  }

                  return item;
                }),
              };
            }),
          }
        : proj
    );

    setList(updatedData);
  };
  const handdleDragStart = (item, itemsid) => {
    setDraggedItem({ ...item });
    setDragid(itemsid);
  };

  const handdledrop = (statusname) => {
    if (!draggedItem) return;

    const updatedData = list.map((proj) => {
      if (proj.id !== activeid) return proj;

      return {
        ...proj,
        lists: proj.lists.map((items) => {
          if (items.id !== taskid) return items;

          let updatedTasks = items.tasks.map((task) => {
            if (task.id === dragid) {
              return {
                ...task,
                subtasks: task.subtasks.filter(
                  (sub) => sub.id !== draggedItem.id
                ),
              };
            }
            return task;
          });

          const taskExist = updatedTasks.some(
            (task) => task.taskname === statusname
          );

          if (taskExist) {
            updatedTasks = updatedTasks.map((task) =>
              task.taskname === statusname
                ? {
                    ...task,
                    subtasks: [
                      ...task.subtasks,
                      {
                        ...draggedItem,
                        id: Date.now(),
                        status: statusname,
                      },
                    ],
                  }
                : task
            );
          } else {
            updatedTasks.push({
              id: Date.now(),
              taskname: statusname,
              subtasks: [
                {
                  ...draggedItem,
                  id: Date.now(),
                  status: statusname,
                },
              ],
            });
          }

          return {
            ...items,
            tasks: updatedTasks,
          };
        }),
      };
    });

    setDraggedItem(null);
    setList(updatedData);
  };

  const allowdrop = (e) => {
    e.preventDefault();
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

  return (
    <>
      {list.map((proj, i) =>
        proj.id === activeid ? (
          <div className="mt-7 text-gray-900 px-7" key={i}>
            <div className="grid  lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-5 ">
              <div
                className=" px-8 bg-gray-900 text-gray-400 rounded-sm "
                onDrop={() => handdledrop("Todo")}
                onDragOver={allowdrop}
              >
                <div
                  className={
                    "bg-gray-600 w-25 rounded text-white flex gap-2 px-2 mt-5"
                  }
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
                      class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted"
                      className="w-5"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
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
                  </span>
                  <div> Todo</div>
                </div>

                {proj.lists.map((task, taskindex) =>
                  task.id === (taskid || 1)
                    ? task.tasks.map((items, i) =>
                        items.subtasks.map((item, itemindex) => {
                          const isAssignedToCurrentUser = item.loginids.some(
                            (val) => val.loginid === user.id
                          );

                          if (!isAssignedToCurrentUser) return null;

                          return item.status !== "Process" &&
                            item.status !== "Completed" &&
                            item ? (
                            <div
                              className="flex justify-between mt-3 gap-2 border-1 border-gray-500 rounded-xl p-3 flex-col mt-2 rounded cursor-pointer"
                              draggable
                              onDragStart={() =>
                                handdleDragStart(item, items.id)
                              }
                              key={item.id}
                            >
                              <div className="flex justify-between relative">
                                <input
                                  className="  outline-none "
                                  placeholder="Enter task here "
                                  type="text"
                                  onChange={(e) =>
                                    handleEdite(item.id, i, e.target.value)
                                  }
                                  onKeyDown={handlekeyDown}
                                  readOnly={isEditing !== item.id}
                                  ref={isEditing === item.id ? inputRef : null}
                                  value={item.subtaskname}
                                />
                                <div className=" absolute  end-0">
                                  <a
                                    className="cursor-pointer"
                                    onClick={() =>
                                      handleComplete(items.taskname, itemindex)
                                    }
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
                                        class="icon icon-tabler icons-tabler-outline icon-tabler-check"
                                        className="inline w-4"
                                      >
                                        <path
                                          stroke="none"
                                          d="M0 0h24v24H0z"
                                          fill="none"
                                        />
                                        <path d="M5 12l5 5l10 -10" />
                                      </svg>
                                    </span>
                                  </a>
                                  <a className="cursor-pointer">
                                    <span className="">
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
                                        class="icon icon-tabler icons-tabler-outline icon-tabler-circle-plus"
                                        className="inline w-4 ms-3"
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
                                  </a>
                                  <a className="cursor-pointer">
                                    <span
                                      onClick={() => handleEditClick(item.id)}
                                    >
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
                                        class="icon icon-tabler icons-tabler-outline icon-tabler-pencil "
                                        className="inline ms-3 w-5"
                                      >
                                        <path
                                          stroke="none"
                                          d="M0 0h24v24H0z"
                                          fill="none"
                                        />
                                        <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
                                        <path d="M13.5 6.5l4 4" />
                                      </svg>
                                    </span>
                                  </a>
                                </div>
                              </div>
                              <div className="flex gap-8 relative">
                                <div
                                  className="flex gap-3 cursor-pointer "
                                  onClick={() => {
                                    setShowdate(true);
                                    setMemberId(item.id);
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
                                  <span>{item.dudate}</span>
                                </div>
                                {memeberid === item.id && showdate ? (
                                  <LocalizationProvider
                                    dateAdapter={AdapterDayjs}
                                  >
                                    <DateCalendar
                                      value={selectedDate}
                                      onChange={(e) =>
                                        handleDateChange(item.id, items.id, e)
                                      }
                                      ref={openRef}
                                      showDaysOutsideCurrentMonth
                                      fixedWeekNumber={6}
                                      className="bg-gray-700 z-50 rounded-xl absolute top-8 w-10 -left-3"
                                    />
                                  </LocalizationProvider>
                                ) : null}

                                <div>
                                  <div
                                    className="flex gap-3 cursor-pointer"
                                    onClick={() => {
                                      setShowpriority(true);
                                      setMemberId(item.id);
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
                                              item.priority === "Urgent"
                                                ? "red"
                                                : item.priority === "High"
                                                ? "yellow"
                                                : item.priority === "Low"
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
                                      {item.priority !== ""
                                        ? item.priority
                                        : "Noramal"}
                                    </span>
                                  </div>

                                  {memeberid === item.id && showpriority ? (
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
                                                  handlePriorityChange(
                                                    item.id,
                                                    items.id,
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
                                                    setShowpriority(false);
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
                              </div>
                            </div>
                          ) : null;
                        })
                      )
                    : null
                )}

                <div className="mt-3 py-5 flex">
                  <input
                    placeholder="Enter task"
                    className="outline-none  rounded focus:border-gray-800 border-b-2 px-2  me-2"
                    value={inputsByStatus["Todo"]}
                    onChange={(e) =>
                      setInputsByStatus({
                        ...inputsByStatus,
                        Todo: e.target.value,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleInput("Todo", 1, e);
                      }
                    }}
                  />

                  <button
                    className="bg-white rounded px-2 py-1 cursor-pointer"
                    onClick={(e) => handleInput("Todo", 1, e)}
                  >
                    Save
                  </button>
                </div>
              </div>

              <div
                className=" px-8 bg-gray-900 text-gray-400 rounded-sm "
                onDrop={() => handdledrop("Process")}
                onDragOver={allowdrop}
              >
                <div
                  className={
                    "bg-blue-500 w-25 rounded  flex gap-2 px-2 text-white mt-5"
                  }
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
                      class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-p"
                      className="w-5"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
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
                  </span>
                  <div>Process</div>
                </div>

                {proj.lists.map((task, taskindex) =>
                  task.id == (taskid || 1)
                    ? task.tasks.map((items, i) =>
                        items.subtasks.map((item, itemindex) => {
                          const isAssignedToCurrentUser = item.loginids.some(
                            (val) => val.loginid === user.id
                          );

                          if (!isAssignedToCurrentUser) return null;
                          return item.status === "Process" ? (
                            <div
                              className="flex justify-between mt-3 gap-2 border-1 border-gray-500 rounded-xl p-3 flex-col mt-2 rounded cursor-pointer"
                              draggable
                              onDragStart={() =>
                                handdleDragStart(item, items.id)
                              }
                              key={item.id}
                            >
                              <div className="flex justify-between relative">
                                <input
                                  className="  outline-none "
                                  placeholder="Enter task here "
                                  type="text"
                                  onChange={(e) =>
                                    handleEdite(item.id, i, e.target.value)
                                  }
                                  onKeyDown={handlekeyDown}
                                  readOnly={isEditing !== item.id}
                                  ref={isEditing === item.id ? inputRef : null}
                                  value={item.subtaskname}
                                />
                                <div className=" absolute  end-0">
                                  <a
                                    className="cursor-pointer"
                                    onClick={() =>
                                      handleComplete(items.taskname, itemindex)
                                    }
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
                                        class="icon icon-tabler icons-tabler-outline icon-tabler-check"
                                        className="inline w-4"
                                      >
                                        <path
                                          stroke="none"
                                          d="M0 0h24v24H0z"
                                          fill="none"
                                        />
                                        <path d="M5 12l5 5l10 -10" />
                                      </svg>
                                    </span>
                                  </a>
                                  <a className="cursor-pointer">
                                    <span className="">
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
                                        class="icon icon-tabler icons-tabler-outline icon-tabler-circle-plus"
                                        className="inline w-4 ms-3"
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
                                  </a>
                                  <a className="cursor-pointer">
                                    <span
                                      onClick={() => handleEditClick(item.id)}
                                    >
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
                                        class="icon icon-tabler icons-tabler-outline icon-tabler-pencil "
                                        className="inline ms-3 w-5"
                                      >
                                        <path
                                          stroke="none"
                                          d="M0 0h24v24H0z"
                                          fill="none"
                                        />
                                        <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
                                        <path d="M13.5 6.5l4 4" />
                                      </svg>
                                    </span>
                                  </a>
                                </div>
                              </div>
                              <div className="flex gap-8 relative">
                                <div
                                  className="flex gap-3 cursor-pointer "
                                  onClick={() => {
                                    setShowdate(true);
                                    setMemberId(item.id);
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
                                  <span>{item.dudate}</span>
                                </div>
                                {memeberid === item.id && showdate ? (
                                  <LocalizationProvider
                                    dateAdapter={AdapterDayjs}
                                  >
                                    <DateCalendar
                                      value={selectedDate}
                                      onChange={(e) =>
                                        handleDateChange(item.id, i, e)
                                      }
                                      showDaysOutsideCurrentMonth
                                      fixedWeekNumber={6}
                                      className="bg-gray-700 z-50 rounded-xl absolute w-10 -left-5"
                                    />
                                  </LocalizationProvider>
                                ) : null}
                                {/* <div className="h-2">
                                  <select
                                    name="cars"
                                    id="cars"
                                    className="bg-green-400  rounded  outline-none cursor-pointer"
                                    onChange={(e) =>
                                      handlePriorityChange(
                                        items.taskname,
                                        e.target.value,
                                        itemindex
                                      )
                                    }
                                    value={item.priority || "Normal"}
                                  >
                                    <optgroup label="Priority pt-2">
                                      <option value="Urgent">Urgent</option>
                                      <option value="High">High</option>
                                      <option value="Normal">Normal</option>
                                      <option value="Low">Low</option>
                                    </optgroup>
                                  </select>
                                </div> */}
                                <div>
                                  <div
                                    className="flex gap-3 cursor-pointer"
                                    onClick={() => {
                                      setShowpriority(true);
                                      setMemberId(item.id);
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
                                              item.priority === "Urgent"
                                                ? "red"
                                                : item.priority === "High"
                                                ? "yellow"
                                                : item.priority === "Low"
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
                                      {item.priority !== ""
                                        ? item.priority
                                        : "Noramal"}
                                    </span>
                                  </div>

                                  {memeberid === item.id && showpriority ? (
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
                                                  handlePriorityChange(
                                                    item.id,
                                                    items.id,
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
                                                    setShowpriority(false);
                                                  }}
                                                  ref={openRef}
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
                              </div>
                            </div>
                          ) : null;
                        })
                      )
                    : null
                )}
                <div className="mt-3 py-5 flex">
                  <input
                    placeholder="Enter task"
                    className="outline-none  rounded focus:border-gray-800 border-b-2 px-2  me-2"
                    value={inputsByStatus["Process"]}
                    onChange={(e) =>
                      setInputsByStatus({
                        ...inputsByStatus,
                        Process: e.target.value,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleInput("Process", 1, e);
                      }
                    }}
                  />

                  <button
                    className="bg-white rounded px-2 py-1 cursor-pointer"
                    onClick={(e) => handleInput("Process", 1, e)}
                  >
                    Save
                  </button>
                </div>
              </div>

              <div
                className=" px-8 bg-gray-900 text-gray-400 rounded-sm "
                onDrop={() => handdledrop("Completed")}
                onDragOver={allowdrop}
              >
                <div
                  className={
                    "bg-green-500 w-32 rounded text-white flex gap-2 px-2 mt-5"
                  }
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
                      class="icon icon-tabler icons-tabler-outline icon-tabler-circle-dotted-letter-c"
                      className="w-5"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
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
                  </span>
                  <div>Completed</div>
                </div>

                {proj.lists.map((task, taskindexs) =>
                  task.id == (taskid || 1)
                    ? task.tasks.map((items, i) =>
                        items.subtasks.map((item, itemindex) => {
                          const isAssignedToCurrentUser = item.loginids.some(
                            (val) => val.loginid === user.id
                          );

                          if (!isAssignedToCurrentUser) return null;
                          return item.status === "Completed" ? (
                            <div
                              className="flex justify-between mt-3 gap-2 border-1 border-gray-500 rounded-xl p-3 flex-col mt-2 rounded cursor-pointer"
                              key={item.id}
                              draggable
                              onDragStart={() =>
                                handdleDragStart(item, items.id)
                              }
                            >
                              <div className="flex justify-between relative">
                                <input
                                  className="  outline-none "
                                  placeholder="Enter task here"
                                  type="text"
                                  onChange={(e) =>
                                    handleEdite(item.id, i, e.target.value)
                                  }
                                  onKeyDown={handlekeyDown}
                                  readOnly={isEditing !== item.id}
                                  ref={isEditing === item.id ? inputRef : null}
                                  value={item.subtaskname}
                                />

                                <div className=" absolute  end-0">
                                  <a className="cursor-pointer">
                                    <span className="">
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
                                        class="icon icon-tabler icons-tabler-outline icon-tabler-circle-plus"
                                        className="inline w-4 ms-3"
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
                                  </a>
                                  <a className="cursor-pointer">
                                    <span
                                      onClick={() => handleEditClick(item.id)}
                                    >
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
                                        class="icon icon-tabler icons-tabler-outline icon-tabler-pencil "
                                        className="inline ms-3 w-5"
                                      >
                                        <path
                                          stroke="none"
                                          d="M0 0h24v24H0z"
                                          fill="none"
                                        />
                                        <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
                                        <path d="M13.5 6.5l4 4" />
                                      </svg>
                                    </span>
                                  </a>
                                </div>
                              </div>
                              <div className="flex gap-8 relative">
                                <div
                                  className="flex gap-3 cursor-pointer "
                                  onClick={() => {
                                    setShowdate(true);
                                    setMemberId(item.id);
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
                                  <span>{item.dudate}</span>
                                </div>
                                {memeberid === item.id && showdate ? (
                                  <LocalizationProvider
                                    dateAdapter={AdapterDayjs}
                                  >
                                    <DateCalendar
                                      value={selectedDate}
                                      // onChange={handleDateChange}
                                      onChange={(e) =>
                                        handleDateChange(item.id, i, e)
                                      }
                                      ref={openRef}
                                      showDaysOutsideCurrentMonth
                                      fixedWeekNumber={6}
                                      className="bg-gray-700 z-50 rounded-xl absolute top-8 w-10 -left-3"
                                    />
                                  </LocalizationProvider>
                                ) : null}
                                {/* <div className="h-2">
                                  <select
                                    name="cars"
                                    id="cars"
                                    className="bg-green-400  rounded  outline-none cursor-pointer"
                                    onChange={(e) =>
                                      handlePriorityChange(
                                        items.taskname,
                                        e.target.value,
                                        itemindex
                                      )
                                    }
                                    value={item.priority || "Normal"}
                                  >
                                    <optgroup label="Priority pt-2">
                                      <option value="Urgent">Urgent</option>
                                      <option value="High">High</option>
                                      <option value="Normal">Normal</option>
                                      <option value="Low">Low</option>
                                    </optgroup>
                                  </select>
                                </div> */}
                                <div className="">
                                  <div
                                    className="flex gap-3 cursor-pointer"
                                    onClick={() => {
                                      setShowpriority(true);
                                      setMemberId(item.id);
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
                                              item.priority === "Urgent"
                                                ? "red"
                                                : item.priority === "High"
                                                ? "yellow"
                                                : item.priority === "Low"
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
                                      {item.priority !== ""
                                        ? item.priority
                                        : "Noramal"}
                                    </span>
                                  </div>

                                  {memeberid === item.id && showpriority ? (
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
                                                  handlePriorityChange(
                                                    item.id,
                                                    items.id,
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
                                                    setShowpriority(false);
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
                              </div>
                            </div>
                          ) : null;
                        })
                      )
                    : null
                )}
                <div className="mt-3 py-5 flex">
                  <input
                    placeholder="Enter task"
                    className="outline-none  rounded focus:border-gray-800 border-b-2 px-2  me-2"
                    value={inputsByStatus["Completed"]}
                    onChange={(e) =>
                      setInputsByStatus({
                        ...inputsByStatus,
                        Completed: e.target.value,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleInput("Completed", 1, e);
                      }
                    }}
                  />

                  <button
                    className="bg-white rounded px-2 py-1 cursor-pointer"
                    onClick={(e) => handleInput("Completed", 1, e)}
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : null
      )}
    </>
  );
}

export default Board;
