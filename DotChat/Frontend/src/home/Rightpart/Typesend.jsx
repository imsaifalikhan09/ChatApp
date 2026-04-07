import React, { useState } from "react";
import { IoSend } from "react-icons/io5";
import useSendMessage from "../../context/useSendMessage.js";
function Typesend() {
  const [message, setMessage] = useState("");
  const { loading, sendMessages } = useSendMessage();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    await sendMessages(message);
    setMessage("");
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#0f172a] border-t border-slate-800 px-4 py-4 backdrop-blur-md"
    >
      <div className="flex items-center gap-3 max-w-7xl mx-auto">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-slate-800/50 text-slate-100 placeholder:text-slate-500 text-sm md:text-base rounded-2xl px-5 py-3 border border-slate-700/50 focus:border-emerald-500/50 focus:bg-slate-800 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-300 outline-none shadow-inner"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !message.trim()}
          className={`p-3.5 rounded-2xl flex items-center justify-center transition-all duration-300 ${
            loading || !message.trim()
              ? "bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700/50"
              : "bg-emerald-600 text-white hover:bg-emerald-500 active:scale-95 shadow-lg shadow-emerald-900/20"
          }`}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
          ) : (
            <IoSend
              className={`text-xl ${message.trim() ? "translate-x-0.5" : "opacity-50"}`}
            />
          )}
        </button>
      </div>
    </form>
  );
}
export default Typesend;
