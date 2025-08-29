import { FaBell } from 'react-icons/fa';
import { RiMenuFold3Fill, RiMenuFold4Fill } from 'react-icons/ri';

export default function NavBar({
  collapsed,
  toggleSidebar,
}: {
  collapsed: boolean;
  toggleSidebar: () => void;
}) {
  return (
    <nav className="flex items-center justify-between bg-white shadow px-4 py-2">
      {/* زرار فتح/قفل الـ Sidebar */}
      <button
        onClick={toggleSidebar}
        className="text-gray-700 text-xl p-2 hover:bg-gray-100 rounded-lg transition"
      >
        {collapsed ? <RiMenuFold4Fill size={25} /> : <RiMenuFold3Fill size={25} />}
      </button>

    <div className="flex gap-4">
 {/* مربع البحث */}
      <div className="flex-1 mx-4 max-w-md">
        <input
          type="text"
          placeholder="Search...."
          className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* أيقونة الجرس */}
      <button className="relative text-gray-700 text-xl p-2 hover:bg-gray-100 rounded-lg transition">
        <FaBell />
        
      </button>
    </div>
     
    </nav>
  );
}
