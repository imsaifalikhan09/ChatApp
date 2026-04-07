import React, { useEffect } from "react";
import Chatuser from "./Chatuser";
import Messages from "./Messages";
import Typesend from "./Typesend";
import useConversation from "../../zustand/useConversation.js";
import { useAuth } from "../../context/AuthProvider.jsx";
import { CiMenuFries } from "react-icons/ci";
function Right() {
  const { selectedConversation, setSelectedConversation } = useConversation();
  useEffect(() => {
    return () => setSelectedConversation(null);
  }, [setSelectedConversation]);
  return (
    <div className="w-full h-screen bg-slate-50 flex flex-col overflow-hidden">
      {!selectedConversation ? (
        <NoChatSelected />
      ) : (
        <>
          <Chatuser />
          <div className="flex-1 overflow-hidden flex flex-col">
            <Messages />
          </div>
          <Typesend />
        </>
      )}
    </div>
  );
}
const NoChatSelected = () => {
  const [authUser] = useAuth();
  return (
    <div className="flex flex-col h-full w-full bg-slate-900 items-center justify-center relative px-4">
      <label
        htmlFor="my-drawer-2"
        className="btn btn-ghost drawer-button lg:hidden absolute left-5 top-5"
      >
        <CiMenuFries className="text-white text-2xl" />
      </label>
      <div className="text-center space-y-4">
        <div className="bg-slate-800 p-6 rounded-full inline-block mb-4 shadow-2xl">
          <span className="text-5xl animate-bounce inline-block">💬</span>
        </div>
        <h1 className="text-3xl font-bold text-white">
          Welcome,{" "}
          <span className="text-emerald-500">{authUser.user.fullname}</span>
        </h1>
        <p className="text-slate-400 max-w-sm mx-auto leading-relaxed">
          No chat selected. Please pick a contact from the sidebar to start a
          conversation.
        </p>
      </div>
    </div>
  );
};
export default Right;
