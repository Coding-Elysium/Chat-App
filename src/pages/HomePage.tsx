import Sidebar from "../components/Sidebar";
import ChatContainer from "../components/ChatContainer";
import RightSideBar from "../components/RightSidebar";
import { useState } from "react";
import type { User } from "../interface/interface";

const HomePage = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  return (
    <div className="border h-screen w-full sm:px-[15%] sm:py-[5%]">
      <div
        className={`backdrop-blur-xl border-2 border-gray-600 rounded-2xl overflow-hidden h-full grid relative 
          ${
            selectedUser
              ? "md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]"
              : "md:grid-cols-2"
          }`}
      >
        <Sidebar selectedUser={selectedUser} setSelectedUser={setSelectedUser}/>
        <ChatContainer selectedUser ={selectedUser} setSelectedUser={setSelectedUser}/>
        <RightSideBar selectedUser ={selectedUser} setSelectedUser={setSelectedUser}/>
      </div>

      
    </div>
  );
};

export default HomePage;
