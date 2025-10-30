import React, { useContext, useState } from "react";
import Login from "../Login";
import { LoggedInContext } from "../../components/Context/context";
import { Navigate } from "react-router";
import { pageRoutes } from "../../constants/pageRoutes";

const Homepage = () => {
  const { isloggedin } = useContext(LoggedInContext);

  if (isloggedin) {
    return <Navigate to={pageRoutes.ABOUT} replace />;
  }

  return (
    <section className="w-full my-auto">
      <Login />
    </section>
  );
};

export default Homepage;
