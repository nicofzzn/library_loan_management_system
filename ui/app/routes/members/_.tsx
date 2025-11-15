import { Outlet } from "react-router";

export default function () {
  return (
    <div className="overflow-x-auto w-200">
      <Outlet />
    </div>
  )
}
