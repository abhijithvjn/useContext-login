import React, { useContext } from "react";
import { LoggedInContext } from "../Context/context";
import { pageRoutes } from "../../constants/pageRoutes";
import { Navigate } from "react-router";

const PrivateRoute = ({ children }) => {
  const { isloggedin } = useContext(LoggedInContext);

  if (!isloggedin) {
    return <Navigate to={pageRoutes.HOME} replace />;
  }
  return children;
};

export default PrivateRoute;
