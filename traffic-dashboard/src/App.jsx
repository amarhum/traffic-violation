// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Dashboard from "./pages/Dashboard";
// import LiveMonitoring from "./pages/LiveMonitoring";
// import CameraInput from "./pages/CameraInput";
// import Gallery from "./pages/Gallery";

// function Placeholder({ title }) {
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold">{title}</h1>
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Dashboard />} />
//         <Route path="/LiveMonitoring" element={ <LiveMonitoring/> } />
//         <Route path="/cameras" element={<CameraInput />} />
//         <Route path="/gallery" element={<Gallery />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import LiveMonitoring from "./pages/LiveMonitoring";
import CameraInput from "./pages/CameraInput";
import Gallery from "./pages/Gallery";
import Login from "./pages/Login";
import { ProtectedRoute } from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/liveMonitoring"
          element={
            <ProtectedRoute>
              <LiveMonitoring />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cameras"
          element={
            <ProtectedRoute>
              <CameraInput />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gallery"
          element={
            <ProtectedRoute>
              <Gallery />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}