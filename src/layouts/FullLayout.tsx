import { Outlet } from "react-router-dom";
import Navbar from "./Navbar/Navbar";

const FullLayout = () => {
  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <Navbar />
      <div className="grid grid-cols-12 gap-8">
        <Outlet />
      </div>
    </div>
  );
};

export default FullLayout;
