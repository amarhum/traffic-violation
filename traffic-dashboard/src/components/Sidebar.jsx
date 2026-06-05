// import { NavLink } from "react-router-dom";
// import {
//   LayoutDashboard,
//   BarChart3,
//   Video,
//   AlertCircle,
// } from "lucide-react";

// export function Sidebar() {
//   return (
//     <aside className="w-64 bg-gray-50 border-r flex flex-col min-h-screen">
      

//       <div className="p-6">
//         <div className="flex items-center gap-3">
//           <div className="bg-blue-600 text-white p-2 rounded-xl">
//             <BarChart3 size={20} />
//           </div>
//           <div>
//             <h1 className="font-bold text-lg">TraffiTrack</h1>
//             <p className="text-xs text-gray-500">Admin Dashboard</p>
//           </div>
//         </div>
//       </div>

//       {/* MENU */}
//       <nav className="flex-1 px-4 space-y-2">
//         <Menu to="/" icon={<LayoutDashboard size={18} />} label="Home" />
//         <Menu to="/gallery" icon={<Video size={18} />} label="Gallery" />
//         <Menu to="/liveMonitoring" icon={<Video size={18} />} label="Live Feed" />
//       </nav>

//       {/* USER */}
//       <div className="p-4 border-t bg-white">
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 bg-orange-200 rounded-full flex items-center justify-center text-sm font-semibold">
//             RC
//           </div>
//           <div>
//             <p className="text-sm font-medium">Robert Chen</p>
//             <p className="text-xs text-gray-500">System Admin</p>
//           </div>
//         </div>
//       </div>
//     </aside>
//   );
// }

// function Menu({ to, icon, label }) {
//   return (
//     <NavLink
//       to={to}
//       className={({ isActive }) =>
//         `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
//           isActive
//             ? "bg-blue-100 text-blue-600 font-semibold"
//             : "text-gray-600 hover:bg-gray-100"
//         }`
//       }
//     >
//       {icon}
//       <span>{label}</span>
//     </NavLink>
//   );
// }

import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart3,
  Video,
  Camera,
  Image,
} from "lucide-react";
import { clearAuth, getUser } from "../utils/auth";

export function Sidebar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    clearAuth();
    navigate("/login");
  };

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200 bg-white">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-600 p-2 text-white">
            <BarChart3 size={20} />
          </div>

          <div>
            <h1 className="text-lg font-bold text-slate-900">TraffiTrack</h1>
            <p className="text-xs text-slate-500">Admin Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto px-4">
        <Menu to="/" icon={<LayoutDashboard size={18} />} label="Home" />
        <Menu to="/liveMonitoring" icon={<Video size={18} />} label="Live Feed" />
        <Menu to="/cameras" icon={<Camera size={18} />} label="Input Kamera" />
        <Menu to="/gallery" icon={<Image size={18} />} label="Gallery" />
      </nav>

      <div className="border-t border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
            {user?.name?.slice(0, 2).toUpperCase() || "AD"}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900">
              {user?.name || "Admin"}
            </p>
            <p className="truncate text-xs text-slate-500">
              {user?.email || "System Admin"}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="mt-4 w-full rounded-lg bg-red-50 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-100"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}

function Menu({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
          isActive
            ? "bg-blue-50 font-semibold text-blue-700"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        }`
      }
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}