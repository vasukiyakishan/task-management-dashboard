import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function useUser() {
  return useContext(AuthContext);
}

export default useUser;
