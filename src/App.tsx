import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { SplashScreen } from "./components/SplashScreen";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AppHeader } from "./components/AppHeader";
import { BottomNavigation } from "./components/BottomNavigation";
import { Home } from "./pages/Home";
import { Stay } from "./pages/Stay";
import { BungalowDetails } from "./pages/BungalowDetails";
import { Explore } from "./pages/Explore";
import { Gallery } from "./pages/Gallery";
import { Booking } from "./pages/Booking";
import { About } from "./pages/About";
import { IslandGuide } from "./pages/IslandGuide";
import { FAQ } from "./pages/FAQ";
import { Contact } from "./pages/Contact";
import { More } from "./pages/More";
import { TripDetails } from "./pages/TripDetails";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1600);
    return () => clearTimeout(timer);
  }, []);
  const isDetailOrSubpage =
    pathname.startsWith("/stay/") ||
    ["/about", "/island-guide", "/faq", "/contact", "/booking"].includes(
      pathname
    );
  const showAppHeader = ["/about", "/island-guide", "/contact"].includes(
    pathname
  );

  return (
    <div className="min-h-screen bg-white flex items-center justify-center sm:py-6 sm:px-4">
      <div
        style={{ transform: "translateZ(0)" }}
        className="w-full max-w-[393px] h-[100dvh] sm:h-[844px] sm:max-h-[92vh] bg-[#F8F9FB] text-[#141824] flex flex-col relative sm:rounded-[48px] sm:border-[10px] sm:border-[#1c1c1e] sm:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.35)] overflow-hidden"
      >
        {/* Phone Status Bar + Middle Notch (visible on desktop/tablet frame) */}
        <div className="hidden sm:flex items-center justify-between px-6 pt-2.5 pb-1.5 bg-[#F8F9FB] shrink-0 select-none">
          <span className="text-[11px] font-semibold text-[#173F35] w-10">
            9:41
          </span>
          <div className="w-28 h-6 bg-[#1c1c1e] rounded-full flex items-center justify-end pr-2.5">
            <span className="w-2 h-2 rounded-full bg-[#2c2c2e] border border-[#3a3a3c]" />
          </div>
          <div className="flex items-center gap-1.5 w-10 justify-end">
            <div className="flex items-end gap-[1.5px] h-2.5">
              <span className="w-[2px] h-1 bg-[#173F35] rounded-full" />
              <span className="w-[2px] h-1.5 bg-[#173F35] rounded-full" />
              <span className="w-[2px] h-2 bg-[#173F35] rounded-full" />
              <span className="w-[2px] h-2.5 bg-[#173F35] rounded-full" />
            </div>
            <div className="w-4 h-2 border border-[#173F35] rounded-[3px] p-[1px] flex items-center">
              <div className="w-full h-full bg-[#173F35] rounded-[1px]" />
            </div>
          </div>
        </div>

        <ScrollToTop />
        <AnimatePresence>{showSplash && <SplashScreen />}</AnimatePresence>
        {showAppHeader && <AppHeader showBack={isDetailOrSubpage} />}

        {/* Scrollable Phone Viewport */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stay" element={<Stay />} />
            <Route path="/stay/:slug" element={<BungalowDetails />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/about" element={<About />} />
            <Route path="/island-guide" element={<IslandGuide />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<More />} />
            <Route path="/more" element={<More />} />
            <Route path="/trip" element={<TripDetails />} />
          </Routes>
        </main>

        {/* Permanent Bottom Navigation */}
        <BottomNavigation />

        {/* Home Indicator Bar */}
        <div className="hidden sm:flex justify-center py-1.5 bg-[#F7F3E9] shrink-0">
          <div className="w-32 h-1 bg-[#1c1c1e]/25 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
