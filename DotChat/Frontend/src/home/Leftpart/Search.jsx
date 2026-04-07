import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import useGetAllUsers from "../../context/useGetAllUsers";
import useConversation from "../../zustand/useConversation";
import toast from "react-hot-toast";

function Search() {
  const [search, setSearch] = useState("");
  const [allUsers] = useGetAllUsers();
  const { setSelectedConversation } = useConversation();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!search) return;
    const conversation = allUsers.find((user) =>
      user.fullname?.toLowerCase().includes(search.toLowerCase()),
    );
    if (conversation) {
      setSelectedConversation(conversation);
      setSearch("");
    } else {
      toast.error("User not found");
    }
  };
  return (
    <div className="h-[12vh] flex items-center border-b border-slate-200 bg-slate/50 backdrop-blur-sm">
      <div className="w-full px-6 py-4">
        <form onSubmit={handleSubmit}>
          <div className="flex items-center space-x-3">
            {/* SEARCH INPUT: Soft Look (Slate-50) */}
            <div className="relative group flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaSearch className="text-slate-400 group-focus-within:text-emerald-500 transition-colors duration-200" />
              </div>
              <input
                type="text"
                className="w-full bg-slate-100 border border-slate-200 rounded-2xl py-3 pl-11 pr-4 text-slate-800 placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-all duration-200 shadow-sm"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
export default Search;
