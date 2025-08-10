import React, { useState } from "react";

import LoginForm from "./LoginForm";
import SignUpForm from "./SignUpForm";
import useUser from "../hooks/useUser";
import Dashboard from "../pages/Dashboard";

function AuthDemo() {
  const { user } = useUser();
  const { showform, setShowform } = useUser();
  const [adduser, setAdduser] = useState("");
  const [error, setError] = useState("");

  return (
    <div>
      {user ? <Dashboard /> : <>{showform ? <LoginForm /> : <SignUpForm />}</>}
    </div>
  );
}

export default AuthDemo;
