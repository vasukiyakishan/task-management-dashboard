import React, { useContext, useEffect, useRef, useState } from "react";
import { userContext } from "../pages/context/Context";

function CreacteTasks({ isopen, setIsopen }) {
  const { list, setList, activeid } = useContext(userContext);
  const [createTask, setCreateTask] = useState("");
  const inputRef = useRef(null);
  const openRef = useRef(null);
  useEffect(() => {
    if (isopen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isopen]);

  useEffect(() => {
    const handleOutside = (event) => {
      if (openRef.current && !openRef.current.contains(event.target)) {
        setIsopen(false);
      }
    };

    if (isopen) {
      document.addEventListener("mousedown", handleOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [isopen]);

  const handlecreatetask = (e) => {
    e.preventDefault();
    if (createTask.trim() === "") return;

    const newtast = list.map((proj) =>
      proj.id === activeid
        ? {
            ...proj,
            lists: [
              ...proj.lists,
              {
                id: Date.now(),
                name: createTask,
                tasks: [
                  {
                    id: 1,
                    taskname: "Todo",
                    subtasks: [],
                  },
                ],
              },
            ],
          }
        : proj
    );

    setList(newtast);
    setIsopen(false);
    setCreateTask("");
  };

  const handleclose = () => {
    setIsopen(false);
  };

  return (
    <>
      <div>
        {isopen ? (
          <div
            style={{ background: "rgba(50,50,50,0.4 )" }}
            className="absolute  rounded  p-4 top-0 left-0 h-screen w-screen z-50"
          >
            <div
              className="absolute bg-zinc-900 p-4 rounded-2xl top-1/2 left-1/2 transform -translate-1/2 z-40"
              ref={openRef}
            >
              <div className="flex justify-between mb-4">
                <h1 className="text-white text-lg">Create list</h1>
                <a className="cursor-pointer " onClick={handleclose}>
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="white"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class="icon icon-tabler icons-tabler-outline icon-tabler-x"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M18 6l-12 12" />
                      <path d="M6 6l12 12" />
                    </svg>
                  </span>
                </a>
              </div>

              <p className="mb-5 text-gray-400">
                All Lists are located within a Space. Lists can house any type
                of task.
              </p>
              <form>
                <div className="mb-3">
                  <label for="name">name :</label>
                  <input
                    placeholder="list of item"
                    ref={inputRef}
                    id="name"
                    className="border-1 outline-none  border-gray-600 rounded-md py-1 w-full mt-2"
                    value={createTask}
                    onChange={(e) => setCreateTask(e.target.value)}
                  />
                </div>
                <div>
                  <h3>
                    Space (location):
                    {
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
                            class="icon icon-tabler icons-tabler-outline icon-tabler-folder-open"
                            className="inline me-1 ms-1"
                          >
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M5 19l2.757 -7.351a1 1 0 0 1 .936 -.649h12.307a1 1 0 0 1 .986 1.164l-.996 5.211a2 2 0 0 1 -1.964 1.625h-14.026a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2h4l3 3h7a2 2 0 0 1 2 2v2" />
                          </svg>
                        </span>
                      </a>
                    }{" "}
                    Project
                  </h3>
                </div>

                <button
                  className="px-4 bg-white rounded py-2 mt-5 cursor-pointer "
                  onClick={handlecreatetask}
                >
                  Create
                </button>
              </form>
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}

export default CreacteTasks;
