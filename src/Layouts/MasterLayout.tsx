
import { Outlet } from "react-router-dom";
import SideBar from "../Components/SideBar/SideBar";
import NavBar from "../Components/NavBar/NavBar";
import { useState } from "react";


export default function MasterLayout() {

  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => setCollapsed(!collapsed);
  return (
    <>
 

      <div className="flex h-screen">
        {/* Sidebar */}
        
          <SideBar collapsed={collapsed} />
        
        {/* المحتوى */}
        <div className="flex-1 md:w-[80%] overflow-y-auto">
          <NavBar collapsed={collapsed} toggleSidebar={toggleSidebar} />
          <Outlet />
        </div>
      </div>
    </>
  );
}
