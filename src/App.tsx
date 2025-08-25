import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="bg-[url('./src/assets/bgImage.svg')] bg-contain">
      <Outlet />
    </div>
  );
}

export default App;
