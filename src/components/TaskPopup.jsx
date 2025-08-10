import React, { useContext, useState, useRef, useEffect } from "react";
import { userContext } from "../pages/context/Context";

function TaskPopup() {
  const { setpopup, popup, list, setList, activeid, taskid, subtaskid } =
    useContext(userContext);
  const tasks = ["Todo", "Process", "Completed"];
  const openRef = useRef(null);
  const [indexs, setIndexs] = useState(0);
  const handleIndex = () => {
    setIndexs((prev) => (prev + 1) % tasks.length);
  };

  useEffect(() => {
    const handleOutside = (event) => {
      if (openRef.current && !openRef.current.contains(event.target)) {
        setpopup(false);
      }
    };

    if (popup) {
      document.addEventListener("mousedown", handleOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [popup]);

  const handleStatusChange = (taskname, i) => {
    const newStatus = tasks[indexs];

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

  const handlePriorityChange = (taskname, newPriority, i) => {
    const upadateddata = list.map((proj) =>
      proj.id === activeid
        ? {
            ...proj,
            lists: proj.lists.map((items) => ({
              ...items,
              tasks: items.tasks.map((item) =>
                item.taskname === taskname
                  ? {
                      ...item,
                      subtasks: item.subtasks.map((subitems, subitemindex) =>
                        subitemindex === i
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

  return (
    <>
      {list.map((lists) =>
        lists.id === activeid
          ? lists.lists.map((lists) =>
              lists.tasks.map((items, i) =>
                items.subtasks.map((subtask, index) =>
                  subtaskid === subtask.id ? (
                    <>
                      <div
                        class="fixed inset-0 bg-black/50 z-40"
                        key={index}
                      ></div>

                      <div
                        class="fixed top-1/2 left-0 transform  -translate-y-1/2
                      bg-gray-950 p-6 rounded-lg shadow-lg z-50  h-full text-white"
                        ref={openRef}
                      >
                        <div className="absolute right-0 p-2 top-1 cursor-pointer">
                          <span onClick={() => setpopup(false)}>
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
                              class="icon icon-tabler icons-tabler-outline icon-tabler-x"
                            >
                              <path
                                stroke="none"
                                d="M0 0h24v24H0z"
                                fill="none"
                              />
                              <path d="M18 6l-12 12" />
                              <path d="M6 6l12 12" />
                            </svg>
                          </span>
                        </div>
                        <div>
                          <div className="px-7 border text-2xl inline-block rounded">
                            <h6>{lists.name}</h6>
                          </div>
                          <div className="mt-6 ">
                            <div className="text-xl">
                              <h5>{subtask.subtaskname}</h5>
                            </div>
                          </div>
                          <div className="mt-12 flex gap-14">
                            <div className="flex gap-7">
                              <ul className="flex flex-col gap-5">
                                <li>
                                  <div className="flex gap-3">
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
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-playstation-circle"
                                          className="w-5"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M12 21a9 9 0 0 0 9 -9a9 9 0 0 0 -9 -9a9 9 0 0 0 -9 9a9 9 0 0 0 9 9z" />
                                          <path d="M12 12m-4.5 0a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0" />
                                        </svg>
                                      </span>
                                    </a>
                                    <span>Status</span>
                                  </div>
                                </li>
                                <li>
                                  <div className="flex gap-3">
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
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-calendar-event"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M4 5m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                                          <path d="M16 3l0 4" />
                                          <path d="M8 3l0 4" />
                                          <path d="M4 11l16 0" />
                                          <path d="M8 15h2v2h-2z" />
                                        </svg>
                                      </span>
                                    </a>
                                    <span>Dates</span>
                                  </div>
                                </li>
                                <li>
                                  <div className="flex gap-3">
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
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-clock-question"
                                          className="w-5"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M20.975 11.33a9 9 0 1 0 -5.717 9.06" />
                                          <path d="M12 7v5l2 2" />
                                          <path d="M19 22v.01" />
                                          <path d="M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" />
                                        </svg>
                                      </span>
                                    </a>
                                    <span>Time Estimate</span>
                                  </div>
                                </li>
                                <li>
                                  <div className="flex gap-3">
                                    <a>
                                      <span>
                                        {" "}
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
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-clock-question"
                                          className="w-5"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M20.975 11.33a9 9 0 1 0 -5.717 9.06" />
                                          <path d="M12 7v5l2 2" />
                                          <path d="M19 22v.01" />
                                          <path d="M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" />
                                        </svg>
                                      </span>
                                    </a>
                                    <span>Track Time</span>
                                  </div>
                                </li>
                                <li>
                                  <div className="flex gap-3">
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
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-chart-scatter-3d"
                                          className="w-5"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M3 20l9 -7" />
                                          <path d="M12 3v10l9 7" />
                                          <path d="M17 12v.015" />
                                          <path d="M17 4.015v.015" />
                                          <path d="M21 8.015v.015" />
                                          <path d="M12 19.015v.015" />
                                          <path d="M3 12.015v.015" />
                                          <path d="M7 8.015v.015" />
                                          <path d="M3 4.015v.015" />
                                        </svg>
                                      </span>
                                    </a>
                                    <span>Relationship</span>
                                  </div>
                                </li>
                              </ul>
                              <ul className="flex flex-col gap-3">
                                <li className="flex gap-3">
                                  <div
                                    className={
                                      subtask.status === "Todo"
                                        ? "px-4 py-1 bg-gray-700 rounded flex"
                                        : subtask.status === "Process"
                                        ? "px-4 py-1 bg-blue-500 rounded flex"
                                        : subtask.status === "Completed"
                                        ? "px-4 py-1 bg-green-500 rounded flex"
                                        : ""
                                    }
                                  >
                                    <span>
                                      {subtask.status}
                                      {/* {tasks[indexs]} */}
                                    </span>
                                    <div className="ms-2">
                                      <span
                                        className="cursor-pointer "
                                        onClick={() => {
                                          handleIndex(),
                                            handleStatusChange(
                                              items.taskname,
                                              index
                                            );
                                        }}
                                      >
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          fill="currentColor"
                                          class="icon icon-tabler icons-tabler-filled icon-tabler-caret-right"
                                          className="w-4 "
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M9 6c0 -.852 .986 -1.297 1.623 -.783l.084 .076l6 6a1 1 0 0 1 .083 1.32l-.083 .094l-6 6l-.094 .083l-.077 .054l-.096 .054l-.036 .017l-.067 .027l-.108 .032l-.053 .01l-.06 .01l-.057 .004l-.059 .002l-.059 -.002l-.058 -.005l-.06 -.009l-.052 -.01l-.108 -.032l-.067 -.027l-.132 -.07l-.09 -.065l-.081 -.073l-.083 -.094l-.054 -.077l-.054 -.096l-.017 -.036l-.027 -.067l-.032 -.108l-.01 -.053l-.01 -.06l-.004 -.057l-.002 -12.059z" />
                                        </svg>
                                      </span>
                                    </div>
                                  </div>
                                  {subtask.status !== "Completed" ? (
                                    <div className="px-4 py-1 bg-gray-700 rounded cursor-pointer">
                                      <span
                                        onClick={() =>
                                          handleComplete(items.taskname, index)
                                        }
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
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-check"
                                          className="w-5"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M5 12l5 5l10 -10" />
                                        </svg>
                                      </span>
                                    </div>
                                  ) : null}
                                </li>
                                <li>
                                  <input
                                    placeholder="enter here"
                                    className="text-lg outline-none"
                                  />
                                </li>
                                <li>
                                  <input
                                    placeholder="enter here"
                                    className="text-lg outline-none"
                                  />
                                </li>
                                <li>
                                  <input
                                    placeholder="enter here"
                                    className="text-lg outline-none"
                                  />
                                </li>
                                <li>
                                  <input
                                    placeholder="enter here"
                                    className="text-lg outline-none"
                                  />
                                </li>
                              </ul>
                            </div>
                            <div className="flex gap-7">
                              <ul className="flex flex-col gap-5">
                                <li>
                                  <div className="flex gap-3">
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
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-flag"
                                          className="w-5"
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
                                    </a>
                                    <span>Priority</span>
                                  </div>
                                </li>
                                <li>
                                  <div className="flex gap-3">
                                    <a>
                                      <spa>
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
                                      </spa>
                                    </a>
                                    <span>Print Point</span>
                                  </div>
                                </li>
                                <li>
                                  <div className="flex gap-3">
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
                                          class="icon icon-tabler icons-tabler-outline icon-tabler-tag"
                                          className="w-5"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path d="M7.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                                          <path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3z" />
                                        </svg>
                                      </span>
                                    </a>
                                    <span>Tags</span>
                                  </div>
                                </li>
                              </ul>
                              <ul className="flex flex-col gap-3">
                                <li>
                                  <select
                                    name="cars"
                                    id="cars"
                                    className="px-4 py-1 bg-gray-700 rounded cursor-pointer"
                                    value={subtask.priority || "Normal"}
                                    onChange={(e) =>
                                      handlePriorityChange(
                                        items.taskname,
                                        e.target.value,
                                        index
                                      )
                                    }
                                  >
                                    <optgroup label="Priority pt-2">
                                      <option value="Urgent">Urgent</option>
                                      <option value="High">High</option>
                                      <option value="Normal">Normal</option>
                                      <option value="Low">Low</option>
                                    </optgroup>
                                  </select>
                                </li>
                                <li>
                                  <input
                                    placeholder="enter here"
                                    className="text-lg outline-none"
                                  />
                                </li>
                                <li>
                                  <input
                                    placeholder="enter here"
                                    className="text-lg outline-none"
                                  />
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : null
                )
              )
            )
          : null
      )}
    </>
  );
}

export default TaskPopup;
