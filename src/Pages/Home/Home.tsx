import { Link } from "react-router-dom";
import homeImg from "../../assets/home-img.webp"


export default function Home() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gradient-to-r from-orange-50 to-orange-100 px-6">
      
      {/* Text Section */}
      <div className="md:w-1/2 text-center mb-10 md:mb-0">
        <h1 className="text-5xl font-extrabold mb-6 text-gray-800 leading-tight">
          User Management System
        </h1>
        <p className="text-lg text-center text-gray-600 mb-8 leading-relaxed">
          A modern and powerful system that helps you manage users efficiently. 
          Add new users, assign roles, track activities, and keep everything 
          organized in one place.
        </p>
        <Link to="/dashboard/users">
                <button className="px-8 py-3 bg-amber-500 cursor-pointer text-white font-semibold rounded-xl shadow-lg hover:bg-amber-600 transition">
          Get Started
        </button>
        </Link>

      </div>

      {/* Image Section */}
      <div className="md:w-1/2 flex justify-center">
        <img
          src={homeImg}
          alt="User Management Illustration"
          className="w-80 md:w-[420px] drop-shadow-2xl"
        />
      </div>
    </div>
  );
}
