import React, { useState } from "react";
import { BiLogOutCircle } from "react-icons/bi";
import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

function Logout() {
  const [loading, setLoading] = useState(false);
  const handleLogout = async () => {
    setLoading(true);
    try {
      await axios.post("/api/user/logout");
      localStorage.removeItem("ChatApp");
      Cookies.remove("jwt");
      toast.success("Logged out successfully");
      // Thoda delay taaki toast dikh jaye
      setTimeout(() => {
        window.location.reload();
      }, 500);
    } catch (error) {
      console.log("Error in Logout", error);
      toast.error("Error in logging out");
      setLoading(false);
    }
  };
  return (
    <div className="h-[12vh] flex items-center px-6 bg-slate-900/50 backdrop-blur-lg border-t border-slate-800/60">
      <div className="w-full">
        <button
          onClick={handleLogout}
          disabled={loading}
          className={`flex items-center space-x-3 px-4 py-3 rounded-2xl w-full group transition-all duration-300 ${
            loading
              ? "bg-slate-800 opacity-70 cursor-not-allowed"
              : "hover:bg-rose-500/10 active:scale-95"
          }`}
        >
          {/* ICON SECTION */}
          <div
            className={`p-2 rounded-xl transition-colors duration-300 ${
              loading ? "bg-slate-700" : "bg-slate-800 group-hover:bg-rose-500"
            }`}
          >
            <BiLogOutCircle
              className={`text-2xl transition-colors ${
                loading
                  ? "animate-spin text-slate-400"
                  : "text-slate-300 group-hover:text-white"
              }`}
            />
          </div>

          {/* TEXT SECTION */}
          <div className="text-left">
            <p
              className={`font-bold text-sm transition-colors ${
                loading
                  ? "text-slate-500"
                  : "text-slate-200 group-hover:text-rose-500"
              }`}
            >
              {loading ? "Logging out..." : "Logout"}
            </p>
            {!loading && (
              <p className="text-[10px] text-slate-500 group-hover:text-rose-400 transition-colors uppercase tracking-wider">
                End session
              </p>
            )}
          </div>
        </button>
      </div>
    </div>
  );
}
export default Logout;
