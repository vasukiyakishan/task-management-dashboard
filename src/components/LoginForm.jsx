import React, { useState } from "react";
import useUser from "../hooks/useUser";
import Alert from "react-bootstrap/Alert";

const LoginForm = () => {
  const {
    login,
    showform,
    setShowform,
    error,
    setError,
    alert,
    setAlert,
    signupuser,
  } = useUser();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (formData.username === "") {
      setError("Please Enter username");
    } else if (formData.password === "") {
      setError("Please Enter Password");
    } else if (formData.username && formData.password) {
      const matchuser = signupuser.find(
        (val) => val.username === formData.username
      );

      const result = login(formData.username, formData.password, matchuser.id);

      setFormData({ username: "", password: "" });
    }
  };
  setTimeout(() => {
    setAlert(false);
  }, 1000);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4 relative">
        {alert && (
          <div className=" bg-green-300 founded-full flex px-3 rounded-full gap-3 absolute end-3 top-4">
            <Alert variant="success">Sign Up Successfully</Alert>
            <span className="cursor-pointer">
              <a onClick={() => setAlert(false)}>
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
                  className="w-5"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M18 6l-12 12" />
                  <path d="M6 6l12 12" />
                </svg>
              </a>{" "}
            </span>
          </div>
        )}
        <form
          className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-sm"
          onSubmit={handleLogin}
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Login
          </h2>

          <label
            className="block mb-2 text-sm font-medium text-gray-300"
            htmlFor="username"
          >
            Username
          </label>
          <div className="flex items-center mb-4 bg-gray-700 border border-gray-600 rounded-full">
            <span className="px-3 text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="icon icon-tabler icons-tabler-filled icon-tabler-user"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M12 2a5 5 0 1 1 -5 5l.005 -.217a5 5 0 0 1 4.995 -4.783z" />
                <path d="M14 14a5 5 0 0 1 5 5v1a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-1a5 5 0 0 1 5 -5h4z" />
              </svg>
            </span>
            <input
              id="username"
              type="text"
              name="username"
              placeholder="Your username"
              value={formData.username}
              onChange={handleChange}
              className="w-full p-3 bg-transparent text-white placeholder-gray-400 focus:outline-none"
            />
          </div>

          <label
            className="block mb-2 text-sm font-medium text-gray-300"
            htmlFor="password"
          >
            Password
          </label>
          <div className="flex items-center mb-6 bg-gray-700 border border-gray-600 rounded-full">
            <span className="px-3 text-gray-400">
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
                class="icon icon-tabler icons-tabler-outline icon-tabler-lock"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6z" />
                <path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" />
                <path d="M8 11v-4a4 4 0 1 1 8 0v4" />
              </svg>
            </span>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 bg-transparent text-white placeholder-gray-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded cursor-pointer transition rounded-full"
          >
            Login
          </button>

          <p className="text-white mt-4">
            Don't have an account ?{" "}
            <span
              className="text-blue-400 cursor-pointer"
              onClick={() => setShowform(false)}
            >
              Sign Up
            </span>
          </p>

          {<p className={"mt-4 text-center text-sm text-red-400"}>{error}</p>}
          {/* {<p className="mt-4 text-green-300">{error}</p>} */}
        </form>
      </div>
    </>
  );
};

export default LoginForm;
