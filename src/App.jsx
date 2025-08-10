import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import { Route, Routes } from "react-router-dom";
import AuthDemo from "./components/AuthDemo";

import VirtualizedList from "./pages/VirtualizedList";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";

function App() {
  return (
    <>
      {/* <Routes>
        <Route path="/*" element={<Dashboard />} />
      </Routes> */}
      {/* <Dashboard /> */}
      <AuthDemo />
    </>
  );
}

export default App;
