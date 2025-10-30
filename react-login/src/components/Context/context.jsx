import React, { createContext, useEffect, useState } from "react";
import { getTokenWithExpiry, setTokenWithExpiry } from "../../utilities/tokenWithExpiry";

export const AuthContext = createContext(null);
export const LoggedInContext = createContext(false);

const Context = ({ children }) => {
  const [token, setToken] = useState(null);
  const [isloggedin, setIsloggedin] = useState(false);

  useEffect(() => {
    const storedToken = getTokenWithExpiry();
    if (storedToken) {
      setToken(storedToken);
      setIsloggedin(true);
    }
  }, []);

  const saveToken = (tokenValue, ttl = 60 * 1000) => {
    setToken(tokenValue);
    setIsloggedin(true);
    setTokenWithExpiry(tokenValue, ttl);
  };

  return (
    <AuthContext.Provider value={{ token, saveToken }}>
      <LoggedInContext.Provider value={{ isloggedin, setIsloggedin }}>
        {children}
      </LoggedInContext.Provider>
    </AuthContext.Provider>
  );
};

export default Context;
