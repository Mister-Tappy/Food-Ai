import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { t, useLanguage } from "../lib/language";
import { faBowlFood, faCalendarDays, faHouse, faMapLocationDot, faUser } from "@fortawesome/free-solid-svg-icons";

const ITEMS = [
  { to: "/", label: "หน้าหลัก", icon: faHouse },
  { to: "/thinking", label: "เลือกเมนู", icon: faBowlFood },
  { to: "/map", label: "แผนที่", icon: faMapLocationDot },
  { to: "/diary", label: "ไดอารี่", icon: faCalendarDays },
  { to: "/profile", label: "โปรไฟล์", icon: faUser },
];

export default function BottomNav() {
  const language = useLanguage();
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-around bg-surface/95 backdrop-blur border-t border-slate-200 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(31,26,20,0.06)]"
    >
      {ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/"}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 text-xs px-2 py-1 ${isActive ? "text-primary" : "text-muted"}`
          }
        >
          <FontAwesomeIcon icon={item.icon} className="text-sm" aria-hidden="true" />
          <span>{t(item.label, language)}</span>
        </NavLink>
      ))}
    </nav>
  );
}
