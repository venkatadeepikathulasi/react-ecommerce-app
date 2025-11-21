import Header from "./Header";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <>
      <Header />
      <Outlet />  {/* Here Mens, Womens, Body etc will load */}
    </>
  );
}
