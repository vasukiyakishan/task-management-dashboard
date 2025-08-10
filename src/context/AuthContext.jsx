import React, { createContext, useEffect, useState } from "react";
export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [alert, setAlert] = useState(false);
  const [userpopup, setUserpopup] = useState(false);
  const [user, setUser] = useState(() => {
    const saveUser = localStorage.getItem("authUser");
    return saveUser ? JSON.parse(saveUser) : null;
  });

  const [signupuser, setSignupuser] = useState(() => {
    const saveUser = localStorage.getItem("signuser");
    return saveUser ? JSON.parse(saveUser) : null;
  });

  useEffect(() => {
    if (signupuser) {
      localStorage.setItem("signuser", JSON.stringify(signupuser));
    }
  });

  const [error, setError] = useState("");
  useEffect(() => {
    if (user) {
      localStorage.setItem("authUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("authUser");
    }
  }, [user]);

  const [showform, setShowform] = useState(false);

  const login = (username, password, id) => {
    const users = JSON.parse(localStorage.getItem("user")) || [];

    const userExist = users.find(
      (u) => u.username === username && u.password === password
    );

    if (userExist) {
      setUser({ username, id });
      return { success: true };
    } else {
      setError("Don't have an Account");
    }
  };

  const register = (id, username, password, confirmPassword) => {
    const users = JSON.parse(localStorage.getItem("user")) || [];
    setSignupuser(users);

    const userExist = users.find((u) => u.username === username);

    if (userExist) {
      return { success: false, message: "user is already exist" };
    }
    // setUser(id);
    const newuser = { id, username, password, confirmPassword };

    users.push(newuser);
    localStorage.setItem("user", JSON.stringify(users));
    return { success: true };
  };
  const logout = () => {
    setUser("");
  };
  return (
    <AuthContext.Provider
      value={{
        register,
        login,
        showform,
        setShowform,
        user,
        error,
        setError,
        alert,
        setAlert,
        logout,
        userpopup,
        setUserpopup,
        signupuser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
