import React, { useState } from "react";
import useUser from "../hooks/useUser";

const SignUpForm = () => {
  const { register, showform, setShowform, error, setError, alert, setAlert } =
    useUser();
  const [formData, setFormData] = useState({
    id: Date.now(),
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (formData.username === "") {
      setError("Please Enter username");
    } else if (formData.password === "" || formData.confirmPassword === "") {
      setError("Please Enter Password ");
    } else if (formData.password !== formData.confirmPassword) {
      setError("Password Not Match ");
    } else if (
      formData.username &&
      formData.password &&
      formData.confirmPassword
    ) {
      const result = register(
        formData.id,
        formData.username,
        formData.password,
        formData.confirmPassword
      );

      setShowform(true);
      setAlert(true);
      setFormData({ username: "", password: "", confirmPassword: "" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <form
        className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-sm"
        onSubmit={handleSignup}
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Sign Up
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

        {/* Password */}
        <label
          className="block mb-2 text-sm font-medium text-gray-300"
          htmlFor="password"
        >
          Password
        </label>
        <div className="flex items-center mb-4 bg-gray-700 border border-gray-600 rounded-full">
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

        <label
          className="block mb-2 text-sm font-medium text-gray-300"
          htmlFor="confirmPassword"
        >
          Confirm Password
        </label>
        <div className="flex items-center mb-6 bg-gray-700 border border-gray-600 rounded-full ">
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
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            className="w-full p-3 bg-transparent text-white placeholder-gray-400 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded cursor-pointer transition rounded-full"
        >
          Sign Up
        </button>
        {
          <p className="text-white mt-4">
            Have an Account ?{" "}
            <span className="text-blue-400 ">
              <a className="cursor-pointer" onClick={() => setShowform(true)}>
                Login Here
              </a>
            </span>
          </p>
        }

        {<p className="mt-8 text-center text-sm text-red-400">{error}</p>}
      </form>
    </div>
  );
};

export default SignUpForm;
