
import { Outlet } from "react-router-dom";
import SideBar from "../Components/SideBar/SideBar";
import NavBar from "../Components/NavBar/NavBar";


export default function MasterLayout() {


  return (
    <>
 

      <div className="flex h-screen">
        {/* Sidebar */}
        
          <SideBar />
        
        {/* المحتوى */}
        <div className="flex-1 md:w-[80%] overflow-y-auto">
          <NavBar/>
          <Outlet />
        </div>
      </div>
    </>
  );
}
