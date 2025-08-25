import ChatContainer from "../components/ChatContainer";
import RightSideBar from "../components/RightSideBar";
import Sidebar from "../components/Sidebar";

const HomePage = () => {
  return (
    <div className="border h-screen w-full sm:px-[15%] sm:py-[5%]">
      <div>
        <Sidebar />
        <ChatContainer />
        <RightSideBar />
      </div>
    </div>
  );
};

export default HomePage;
