import { Home, BedDouble, Compass, Images, User } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/stay", label: "Stay", icon: BedDouble },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/gallery", label: "Gallery", icon: Images },
  { to: "/profile", label: "Profile", icon: User },
];

export function BottomNavigation() {
  const location = useLocation();

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="shrink-0 z-50 bg-white border-t border-gray-200 px-2 h-14 flex items-center justify-around"
    >
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
        const isMoreActive =
          to === "/profile" &&
          [
            "/profile",
            "/more",
            "/about",
            "/island-guide",
            "/faq",
            "/contact",
          ].includes(location.pathname);
        const isStayActive =
          to === "/stay" && location.pathname.startsWith("/stay");

        return (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) => {
              const active = isActive || isMoreActive || isStayActive;
              return `flex flex-col items-center justify-center gap-0.5 min-w-[52px] py-1 transition-colors ${
                active ? "text-[#173F35] font-semibold" : "text-gray-400"
              }`;
            }}
          >
            {({ isActive }) => {
              const active = isActive || isMoreActive || isStayActive;
              return (
                <>
                  <Icon
                    className={`w-5 h-5 ${
                      active ? "stroke-[2.25]" : "stroke-[1.75]"
                    }`}
                  />
                  <span className="text-[10px] leading-none">{label}</span>
                </>
              );
            }}
          </NavLink>
        );
      })}
    </nav>
  );
}
