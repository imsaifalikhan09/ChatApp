import React from "react";
import useConversation from "../../zustand/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import useSignupAvatar from "../../context/Signupdata.jsx";

function User({ user }) {
  const { selectedConversation, setSelectedConversation } = useConversation();
  const isSelected = selectedConversation?._id === user._id;
  const { onlineUsers } = useSocketContext();
  const isOnline = onlineUsers.includes(user._id);

  const [avatardata, loading] = useSignupAvatar();
  return (
    <div
      className={`transition-all duration-200 cursor-pointer mx-2 my-1 rounded-2xl ${
        isSelected
          ? "bg-emerald-100 border-emerald-200"
          : "hover:bg-slate-100 border-transparent"
      } border`}
      onClick={() => setSelectedConversation(user)}
    >
      <div className="flex items-center space-x-4 px-4 py-3">
        <div className="relative">
          <div
            className={`w-12 h-12 rounded-full overflow-hidden border-2 ${isSelected ? "border-emerald-400" : "border-white shadow-sm"}`}
          >
            <img
              src={user.avatar?.secure_url || "https://via.placeholder.com/150"}
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
          {isOnline && (
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full shadow-sm"></span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h1
            className={`font-bold truncate ${isSelected ? "text-emerald-900" : "text-slate-800"}`}
          >
            {user.fullname}
          </h1>
          <p
            className={`text-xs truncate ${isSelected ? "text-emerald-700" : "text-slate-500"}`}
          >
            {user.email}
          </p>
        </div>
        {isSelected && (
          <div className="w-1.5 h-8 bg-emerald-500 rounded-full"></div>
        )}
      </div>
    </div>
  );
}
export default User;
