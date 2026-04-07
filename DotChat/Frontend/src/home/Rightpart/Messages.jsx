import React, { useEffect, useRef } from "react";
import Message from "./Message";
import useGetMessage from "../../context/useGetMessage.js";
import Loading from "../../components/Loading.jsx";
import useGetSocketMessage from "../../context/useGetSocketMessage.js";
function Messages() {
  const { loading, messages } = useGetMessage();
  useGetSocketMessage();
  const lastMsgRef = useRef();
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (lastMsgRef.current) {
        lastMsgRef.current.scrollIntoView({
          behavior: "smooth",
        });
      }
    }, 50);
    return () => clearTimeout(timeoutId);
  }, [messages]);
  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 px-2 md:px-4 py-4 no-scrollbar">
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>
      {loading ? (
        <div className="flex justify-center items-center h-full">
          <Loading />
        </div>
      ) : (
        <>
          {messages.length > 0 ? (
            messages.map((message, index) => (
              <div
                key={message._id}
                ref={index === messages.length - 1 ? lastMsgRef : null}
                className="mb-1"
              >
                <Message message={message} />
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full space-y-3 opacity-80">
              <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center text-4xl border border-slate-800 shadow-xl">
                💬
              </div>
              <p className="text-slate-300 font-medium text-lg">
                Start a fresh conversation
              </p>
              <span className="text-slate-500 text-sm">Say! Hi to start</span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
export default Messages;
