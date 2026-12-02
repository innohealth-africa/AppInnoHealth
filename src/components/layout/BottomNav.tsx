import { NavLink } from "react-router-dom";
import { BookOpen, CalendarPlus, House, LayoutGrid, MessageSquare } from "lucide-react";

const item = (active: boolean) =>
  `flex min-w-12 flex-col items-center gap-0.5 text-[10.5px] ${active ? "font-semibold text-pulse" : "text-steel"}`;

// Floating app style bar, phones and tablets only
export function BottomNav() {
  return (
    <nav
      aria-label="Quick links"
      className="fixed inset-x-3 bottom-3 z-30 flex h-16 items-center justify-around rounded-full bg-white shadow-[0_10px_30px_rgba(11,15,57,0.22)] lg:hidden"
    >
      <NavLink to="/" end className={({ isActive }) => item(isActive)}>
        <House size={21} strokeWidth={2} aria-hidden="true" />
        Home
      </NavLink>
      <NavLink to="/services" className={({ isActive }) => item(isActive)}>
        <LayoutGrid size={21} strokeWidth={2} aria-hidden="true" />
        Services
      </NavLink>
      <NavLink
        to="/patients"
        className="flex h-[46px] items-center gap-1.5 rounded-full bg-navy px-4 text-[13px] font-semibold text-white"
      >
        <CalendarPlus size={18} strokeWidth={2.2} aria-hidden="true" />
        Book
      </NavLink>
      <NavLink to="/blog" className={({ isActive }) => item(isActive)}>
        <BookOpen size={21} strokeWidth={2} aria-hidden="true" />
        Blog
      </NavLink>
      <NavLink to="/contact" className={({ isActive }) => item(isActive)}>
        <MessageSquare size={21} strokeWidth={2} aria-hidden="true" />
        Contact
      </NavLink>
    </nav>
  );
}
