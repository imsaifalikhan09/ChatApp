import React from "react";
import Search from "./Search";
import Users from "./Users";
import Logout from "./Logout";

function Left() {
  return (
    <div className="w-full h-screen bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800">
      <div className="flex-shrink-0">
        <Search />
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar bg-slate-900/50">
        <style>
          {`
            .no-scrollbar::-webkit-scrollbar {
              display: none;
            }
            .no-scrollbar {
              -ms-overflow-style: none;  /* IE and Edge */
              scrollbar-width: none;  /* Firefox */
            }
          `}
        </style>
        <Users />
      </div>
      <div className="flex-shrink-0 mt-auto border-t border-slate-800 bg-slate-900/80 backdrop-blur-md">
        <Logout />
      </div>
    </div>
  );
}
export default Left;
