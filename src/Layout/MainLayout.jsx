import React, { useContext } from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router";
import { AuthContext } from "../Context/AuthContex";
import Loading from "../Components/Loading";

const MainLayout = () => {
  const { loading } = useContext(AuthContext);

  if (loading) {
    return <Loading></Loading>;
  }
  return (
    <div>
      <Navbar></Navbar>
      <div className="container mx-auto">
         <Outlet></Outlet>
     </div>
    </div>
  );
};

export default MainLayout;
