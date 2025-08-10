import React from "react";
import useUser from "../hooks/useUser";
import { useRef, useEffect } from "react";

function Userpopup() {
  const { user, logout, userpopup, setUserpopup } = useUser();
  const inputRef = useRef(null);
  useEffect(() => {
    const handlepopup = (event) => {
      if (inputRef.current && !inputRef.current.contains(event.target)) {
        setUserpopup(false);
      }
    };

    if (userpopup) {
      document.addEventListener("mousedown", handlepopup);
    } else {
      document.removeEventListener("mousedown", handlepopup);
    }

    return () => {
      document.removeEventListener("mousedown", handlepopup);
    };
  }, [userpopup]);

  return (
    <div className="absolute top-15 end-0 " ref={inputRef}>
      <div className="p-4 border-2 rounded-xl bg-blue-950  border-gray-600 text-white">
        <div className="flex gap-5 ">
          <div className="bg-blue-700 px-3 py-1 text-white rounded-full text-center cursor-pointer rounded-2xl ">
            <span>{user.username.charAt(0)}</span>
          </div>
          <p>{user.username}</p>
        </div>
        <div
          className="flex mt-3 gap-5 cursor-pointer"
          onClick={() => {
            logout();
            setUserpopup(false);
          }}
        >
          <span>
            <a>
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
                class="icon icon-tabler icons-tabler-outline icon-tabler-logout"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" />
                <path d="M9 12h12l-3 -3" />
                <path d="M18 15l3 -3" />
              </svg>
            </a>
          </span>
          <p>Log out</p>
        </div>
      </div>
    </div>
  );
}

export default Userpopup;
