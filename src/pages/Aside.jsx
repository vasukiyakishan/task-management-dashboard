import React, {
  Children,
  useContext,
  useState,
  useRef,
  useEffect,
} from "react";
import CreatList from "../components/CreatList";
import { userContext } from "./context/Context";
import CreacteTasks from "../components/CreacteTasks";

function Aside() {
  const {
    list,
    setList,
    activeid,
    setActiveid,
    popuphandle,
    setPopuphandle,
    taskid,
    setTaskid,
    popup,
    setpopup,
    delepopup,
    setDelepopup,
  } = useContext(userContext);

  const [isopen, setIsopen] = useState(false);
  const [deletePopupId, setDeletePopupId] = useState(null);
  const [deletelistId, setDeletelistId] = useState(null);
  const openRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("taskid", JSON.stringify(taskid));
  }, [taskid]);
  useEffect(() => {
    localStorage.setItem("activeid", JSON.stringify(activeid));
  }, [activeid]);

  useEffect(() => {
    const handleOutside = (event) => {
      if (openRef.current && !openRef.current.contains(event.target)) {
        setDelepopup(false);
        setDeletelistId(null);
        setDeletelistId(null);
      }
    };

    if (delepopup) {
      document.addEventListener("mousedown", handleOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [delepopup]);

  const handlecreateid = (val) => {
    setActiveid(val);
  };

  const handletaskid = (id) => {
    setTaskid(id);
  };

  const handdledeleteproject = () => {
    const upadateddata = list.filter((newitem) => newitem.id !== deletePopupId);

    setList(upadateddata);
  };
  const handdledeletelist = () => {
    const upadateddata = list.map((proj) =>
      proj.id === activeid
        ? {
            ...proj,
            lists: proj.lists.filter((newitem) => newitem.id !== deletelistId),
          }
        : proj
    );
    setList(upadateddata);
  };

  return (
    <>
      <aside className=" w-80 h-screen  border-r-2 border-gray-600 sticky bg-gray-900 top-0 left-0">
        <div className="relative">
          <ul className="">
            <li>
              <div className="flex justify-between p-4 ">
                <span className="cursor-pointer">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 320 512"
                    className="w-4 h-4 fill-current  transition duration-200 inline-block align-baseline me-2"
                  >
                    <path d="M41 288h238c21.4 0 32.1 25.9 17 41L177 448c-9.4 9.4-24.6 9.4-33.9 0L24 329c-15.1-15.1-4.4-41 17-41z" />
                  </svg>
                  Team Space
                </span>
              </div>
            </li>
            <li className="flex justify-between p-4">
              <div>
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
                      className="inline me-2"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M5 19l2.757 -7.351a1 1 0 0 1 .936 -.649h12.307a1 1 0 0 1 .986 1.164l-.996 5.211a2 2 0 0 1 -1.964 1.625h-14.026a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2h4l3 3h7a2 2 0 0 1 2 2v2" />
                    </svg>
                  </span>
                </a>
                <span>Projects</span>
              </div>

              <div>
                <a
                  className="cursor-pointer"
                  onClick={() => {
                    setIsopen(true);
                    setPopuphandle("Project");
                  }}
                >
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 448 512"
                      className="w-5 inline ms-6"
                      fill="gray"
                    >
                      <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z" />
                    </svg>
                  </span>
                </a>
              </div>
            </li>
          </ul>
          <ul className="ms-8">
            {list.map((val, i) => (
              <>
                <li key={val.id} className="px-4">
                  <div
                    className="flex justify-between cursor-pointer"
                    onClick={() => handlecreateid(val.id)}
                  >
                    <div className="flex gap-3 mb-2">
                      <span className="cursor-pointer">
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
                          class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar"
                        >
                          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                          <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                          <path d="M9 4l0 16" />
                        </svg>
                      </span>

                      <p>{val.projname}</p>
                    </div>

                    <div className="flex gap-1 ms-2 relative">
                      <a className="mt-1">
                        <span
                          onClick={() => {
                            setDeletePopupId(
                              deletePopupId === val.id ? null : val.id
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
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="icon icon-tabler icons-tabler-outline icon-tabler-dots"
                          >
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                            <path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                            <path d="M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                          </svg>
                        </span>
                      </a>
                      {deletePopupId === val.id && delepopup ? (
                        <div
                          className="border-2 rounded py-3 bg-gray-800 px-3 border-gray-700 absolute z-50 top-7"
                          ref={openRef}
                        >
                          <div className="flex gap-3  ">
                            <span
                              className="cursor-pointer"
                              onClick={() => {
                                handdledeleteproject();
                                setActivetaskid(item.id);
                                setDelepopup(false);
                                setDeletePopupId(null);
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
                      <a
                        className="cursor-pointer"
                        onClick={() => {
                          setIsopen(true);
                          setPopuphandle("Task");
                        }}
                      >
                        <span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 448 512"
                            className="w-4 inline "
                            fill="gray"
                          >
                            <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z" />
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                  <ul className="ml-8">
                    {val.lists.map((items, index) => (
                      <li onClick={() => handletaskid(items.id)} key={index}>
                        <div className="flex justify-between cursor-po">
                          <div className="flex gap-3 mb-3 ">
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
                                class="icon icon-tabler icons-tabler-outline icon-tabler-list"
                                className="w-5"
                              >
                                <path
                                  stroke="none"
                                  d="M0 0h24v24H0z"
                                  fill="none"
                                />
                                <path d="M9 6l11 0" />
                                <path d="M9 12l11 0" />
                                <path d="M9 18l11 0" />
                                <path d="M5 6l0 .01" />
                                <path d="M5 12l0 .01" />
                                <path d="M5 18l0 .01" />
                              </svg>
                            </span>

                            <p>{items.name}</p>

                            <a className="mt-1"></a>
                          </div>
                          <div className="relative">
                            <span
                              className="cursor-pointer"
                              onClick={() => {
                                setDeletelistId(
                                  deletelistId === items.id ? null : items.id
                                );
                                setDeletePopupId(null);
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
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="icon icon-tabler icons-tabler-outline icon-tabler-dots"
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

                            {deletelistId === items.id && delepopup ? (
                              <div
                                className="border-2 rounded py-3 bg-gray-800 px-3 border-gray-700 absolute z-50 top-7 "
                                ref={openRef}
                              >
                                <div className="flex gap-3  ">
                                  <span
                                    className="cursor-pointer"
                                    onClick={() => {
                                      handdledeletelist();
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
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </li>
              </>
            ))}
          </ul>
          {popuphandle === "Project" ? (
            <CreatList
              isopen={isopen}
              setIsopen={setIsopen}
              setlist={setList}
              list={list}
            />
          ) : (
            <CreacteTasks isopen={isopen} setIsopen={setIsopen} />
          )}
        </div>
      </aside>
    </>
  );
}

export default Aside;
