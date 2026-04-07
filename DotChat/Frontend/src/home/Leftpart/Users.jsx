import React from "react";
import User from "./User";
import useGetAllUsers from "../../context/useGetAllUsers";
function Users() {
  const [allUsers, loading] = useGetAllUsers();
  return (
    <div className="flex flex-col h-full bg-transparent">
      {/* HEADER: Dark & Elegant */}
      <div className="px-6 py-5 border-b border-slate-800/50">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold text-slate-100 tracking-wide uppercase text-[13px]">
            Message
          </h1>
          <span className="bg-emerald-500/10 text-emerald-400 text-[11px] px-2.5 py-1 rounded-lg border border-emerald-500/20 font-bold">
            {allUsers?.length || 0} Contacts
          </span>
        </div>
      </div>
      <div
        className="flex-1 overflow-y-auto no-scrollbar px-2"
        style={{
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        <style>
          {`
            .no-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>
        {loading ? (
          <div className="flex flex-col justify-center items-center h-60 space-y-3">
            <span className="loading loading-ring loading-lg text-emerald-500"></span>
            <p className="text-slate-500 text-xs animate-pulse">
              Syncing contacts...
            </p>
          </div>
        ) : (
          <div className="space-y-1 mt-2">
            {allUsers.map((user, index) => (
              <User key={index} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default Users;
