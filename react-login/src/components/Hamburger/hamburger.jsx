import React, { useContext, useState } from "react";
import { AuthContext } from "../Context/context";

const Hamburger = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const token = useContext(AuthContext);

  console.log(token, "token");

  return (
    <>
      <button
        className="lg:hidden px-8"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        ☰
      </button>
      {mobileMenuOpen && <div className="absolute left-75 top-full">Mobile Menu</div>}
    </>
  );
};

export default Hamburger;
