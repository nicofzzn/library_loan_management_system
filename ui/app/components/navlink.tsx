import { NavLink } from "react-router";

interface NavButtonProps {
  url: string;
  name: string;
}

export default function NavButton({url, name}: NavButtonProps) {
  return (
    <NavLink
      to={url}
      className={({ isActive, isPending, isTransitioning }) => (isActive ? "menu-active" : "")}
    >
      {name}
    </NavLink>
  );
}
