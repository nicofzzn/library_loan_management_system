import { Outlet } from "react-router";
import NavButton from "~/components/navlink";

export default function Component() {
  return (
    <div className="drawer drawer-open">
      <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content p-5">
        <Outlet/>
      </div>
      <div className="drawer-side">
        <label htmlFor="my-drawer-3" aria-label="close sidebar" className="drawer-overlay"></label>
        <ul className="menu bg-base-200 min-h-full w-64 p-4">
          <li><NavButton url="/" name="Home" /></li>
          <li><NavButton url="/books" name="Books" /></li>
          <li><NavButton url="/members" name="Members" /></li>
          <li><NavButton url="/loans" name="Loans" /></li>
        </ul>
      </div>
    </div>
  );
}