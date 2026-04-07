import React from "react";
import useConversation from "../../zustand/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import { CiMenuFries } from "react-icons/ci";
function Chatuser() {
  const { selectedConversation } = useConversation();
  const { onlineUsers } = useSocketContext();
  const isOnline = onlineUsers.includes(selectedConversation?._id);
  return (
    <div className="w-full h-[65px] flex items-center px-3 bg-[#0f172a] border-b border-slate-800/60 flex-shrink-0 overflow-hidden relative backdrop-blur-lg">
      <label
        htmlFor="my-drawer-2"
        className="absolute left-4 p-1.5 hover:bg-slate-800 rounded-lg lg:hidden cursor-pointer transition-all"
      >
        <CiMenuFries className="text-slate-400 text-xl" />
      </label>
      <div className="flex items-center justify-center mx-auto gap-3">
        {/* BIGGER AVATAR - w-11 h-11 se w-12 h-12 kar diya */}
        <div className="relative flex-shrink-0">
          <div
            className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-300 shadow-lg ${
              isOnline
                ? "border-emerald-500 shadow-emerald-500/20"
                : "border-slate-700"
            }`}
          >
            <img
              src={selectedConversation?.avatar?.secure_url}
              alt="profile"
              className="w-full h-full object-cover scale-105"
            />
          </div>
          {isOnline && (
            <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#0f172a] rounded-full"></span>
          )}
        </div>
        <div className="flex flex-col">
          <h1 className="text-slate-100 font-bold text-base md:text-lg tracking-tight leading-none mb-1">
            {selectedConversation?.fullname}
          </h1>
          <div className="flex items-center gap-1">
            <span
              className={`text-[10px] font-semibold uppercase tracking-widest ${isOnline ? "text-emerald-400" : "text-slate-500"}`}
            >
              {isOnline ? "Active Now" : "Offline"}
            </span>
          </div>
        </div>
      </div>
      <div className="hidden lg:block w-8"></div>
    </div>
  );
}

export default Chatuser;
