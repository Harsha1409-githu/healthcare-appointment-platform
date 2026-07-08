// src/layouts/PublicLayout.jsx

import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "../Navbar";
import MobileBottomNav from "../MobileBottomNav";

export default function PublicLayout() {
 const location = useLocation();

const hideBottomNav = [
  "/provider",
  "/booking",
  "/payment",
  "/chat",
  "/video-call",
].some(route => location.pathname.startsWith(route));
  
  const navigate = useNavigate();


  return (
    <div className="min-h-screen bg-[#f4fbff]">
      <div className="hidden md:block">
        <Navbar />
      </div>
      

      <main className="min-h-screen pb-28 md:pb-0">
        <Outlet />
      </main>

      {!hideBottomNav && <MobileBottomNav />}
    </div>
  );
}