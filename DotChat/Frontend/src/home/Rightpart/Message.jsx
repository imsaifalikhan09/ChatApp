import React from "react";
function Message({ message }) {
  const authUser = JSON.parse(localStorage.getItem("ChatApp"));
  const itsMe = message.senderId === authUser.user._id;
  const chatAlignment = itsMe ? "justify-end" : "justify-start";
  const bubbleStyle = itsMe
    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-2xl rounded-tr-none shadow-lg shadow-indigo-500/30"
    : "bg-slate-200 text-slate-900 rounded-2xl rounded-tl-none shadow-sm border border-slate-300/50";
  const createdAt = new Date(message.createdAt);
  const formattedTime = createdAt.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <div className={`flex w-full px-4 py-2 ${chatAlignment}`}>
      <div
        className={`max-w-[80%] md:max-w-[65%] flex flex-col ${itsMe ? "items-end" : "items-start"}`}
      >
        <div
          className={`px-4 py-2.5 transition-transform hover:scale-[1.01] ${bubbleStyle}`}
        >
          <p className="text-[14.5px] leading-relaxed break-words font-medium">
            {message.message}
          </p>
        </div>
        <div
          className={`text-[9px] mt-1.5 font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1`}
        >
          {formattedTime}
          {itsMe && (
            <span className="flex text-indigo-500 text-[11px]">
              <span>✓</span>
              <span className="-ml-1">✓</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
export default Message;
