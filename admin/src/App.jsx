import React, { useEffect, useState, useRef } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Routes, Route } from "react-router-dom";
import Add from "./pages/Add";
import Orders from "./pages/Orders";
import List from "./pages/List";
import Login from "./components/Login";
import { toast, ToastContainer } from "react-toastify";

export const currency = "$";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const logoutTimer = useRef(null);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");

    if (logoutTimer.current) {
      clearTimeout(logoutTimer.current);
    }
  };

  const resetTimer = () => {
    if (logoutTimer.current) {
      clearTimeout(logoutTimer.current);
    }

    logoutTimer.current = setTimeout(
      () => {
        toast.error("Session expired due to inactivity");
        setTimeout(() => logout(), 500);
      },
      60 * 60 * 1000,
    ); // 1 hour
  };

  useEffect(() => {
    if (!token) return;

    localStorage.setItem("token", token);

    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];

    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    resetTimer(); // start timer

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });

      if (logoutTimer.current) {
        clearTimeout(logoutTimer.current);
      }
    };
  }, [token]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <ToastContainer />

      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <>
          <Navbar setToken={setToken} />
          <hr className="text-gray-300" />

          <div className="flex w-full">
            <Sidebar />

            <div className="w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base">
              <Routes>
                <Route path="/" element={<Add token={token} />} />
                <Route path="/add" element={<Add token={token} />} />
                <Route path="/list" element={<List token={token} />} />
                <Route path="/orders" element={<Orders token={token} />} />
              </Routes>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
