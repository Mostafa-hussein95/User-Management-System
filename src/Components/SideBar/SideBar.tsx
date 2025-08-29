import { FaHome, FaUser } from 'react-icons/fa';
import { Sidebar, Menu, MenuItem } from 'react-pro-sidebar';
import { NavLink } from 'react-router-dom';
import { CgProfile } from 'react-icons/cg';
import { IoMdPersonAdd } from 'react-icons/io';
import { BiLogOut } from 'react-icons/bi';
import { useContext } from 'react';
import { AuthContext } from '../../Context/AuthContext';

interface User {
  id: string;
  firstName: string;
  email: string;
  image: string;
}
interface AuthContextType {
  userData: User | null;
  saveUserData: () => void;
}

export default function SideBar({ collapsed }: { collapsed: boolean }) {
  const { userData } = useContext(AuthContext) as AuthContextType;

  return (
    <div className="h-dvh">
      <Sidebar
        collapsed={collapsed}
        className="h-dvh bg-amber-50"
        backgroundColor="transparent"
        style={{ height: '100%', margin: 'auto', textAlign: 'center', padding: 10 }}
      >
        {/* صورة واسم المستخدم */}
        <div className="text-center my-10">
          <img
            src={userData?.image}
            alt=""
            className={`object-cover m-auto rounded-full transition-all duration-300 
                        ${collapsed ? 'w-10 h-10' : 'w-28 h-28'}`}
          />

          {!collapsed && (
            <>
              <h5 className="font-semibold text-3xl">{userData?.firstName}</h5>
              <h6 className="text-amber-400">Admin</h6>
            </>
          )}
        </div>

        {/* اللينكات */}
        <Menu
         menuItemStyles={{
            button: {
              "&:hover": {
                backgroundColor: " var(--color-amber-500)",
                color: "white",
                borderRadius: "8px",
                fontWeight: "bold",
              }
            },
          }}
        >
          
          <MenuItem icon={<FaHome />} component={<NavLink to="/dashboard" />}>
            Home
          </MenuItem>
          <MenuItem icon={<FaUser />} component={<NavLink to="/dashboard/users" />}>
            Users
          </MenuItem>
          <MenuItem icon={<IoMdPersonAdd />} component={<NavLink to="/dashboard/adduser" />}>
            Add User
          </MenuItem>
          <MenuItem icon={<CgProfile />} component={<NavLink to="/dashboard/profile" />}>
            Profile
          </MenuItem>
          <MenuItem icon={<BiLogOut />} component={<NavLink to="#" />}>
            Logout
          </MenuItem>
        </Menu>
      </Sidebar>
    </div>
  );
}
