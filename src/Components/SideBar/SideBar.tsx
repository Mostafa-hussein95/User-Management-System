import { FaHome, FaUser } from 'react-icons/fa';
import { Sidebar, Menu, MenuItem } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';
import { CgProfile } from 'react-icons/cg';
import { IoMdPersonAdd } from 'react-icons/io';
import { BiLogOut } from 'react-icons/bi';
import { RiMenuFold3Fill, RiMenuFold4Fill } from 'react-icons/ri';
import { useContext, useState } from 'react';
import { AuthContext } from '../../Context/AuthContext';


export default function SideBar() {
  interface User {
    id: string;
    firstName: string;
    email: string;
    image : string;
  }
  interface AuthContextType {
    userData: User | null;
    saveUserData: () => void;
  }

  const {userData} = useContext(AuthContext) as AuthContextType
  const [collapsed, setCollapsed] = useState(false)
  const toggleCollapse = () => {
    setCollapsed(!collapsed)
  }

  return (
    <div className='h-dvh'>
      <Sidebar collapsed={collapsed} className='h-dvh bg-amber-50' backgroundColor="transparent" style={{ height: '100%', margin: 'auto', textAlign: 'center', padding: 10 }}>
        {collapsed ?
          <div className="flex justify-start">
            <RiMenuFold4Fill
              size={25}
              className="cursor-pointer my-2"
              onClick={toggleCollapse}
            />
          </div> :
          <div className="flex justify-end">
            <RiMenuFold3Fill
              size={25}
              className="cursor-pointer my-2"
              onClick={toggleCollapse}
            />
          </div>
        }


        <div className='text-center my-10'>
          <img
            src={userData?.image}
            alt=""
            className={`object-cover m-auto rounded-full transition-all duration-300 
                        ${collapsed ? "w-10 h-10" : "w-28 h-28"}`}
          />

          {!collapsed && (
            <>
              <h5 className='font-semibold text-3xl'>{userData?.firstName}</h5>
              <h6 className='text-amber-400'>Admin</h6>
            </>
          )}

        </div>


        <Menu>
          <MenuItem icon={<FaHome />} component={<Link to="/dashboard" />}>Home</MenuItem>
          <MenuItem icon={<FaUser />} component={<Link to="/dashboard/users" />}>Users</MenuItem>
          <MenuItem icon={<IoMdPersonAdd />} component={<Link to="/dashboard/adduser" />}>Add User</MenuItem>
          <MenuItem icon={<CgProfile />} component={<Link to="/dashboard/profile" />}>Profile</MenuItem>
          <MenuItem icon={<BiLogOut />} component={<Link to="#" />}>Logout</MenuItem>
        </Menu>
      </Sidebar>
    </div>

  );
}
