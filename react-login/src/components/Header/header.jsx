import React from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Link } from "react-router";
import Hamburger from "../Hamburger/hamburger";
import { pageRoutes } from "../../constants/pageRoutes";
const Header = () => {
  return (
    <header className="w-full relative">
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <NavigationMenu className="w-[150px] px-8">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link to="/">Logo</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <NavigationMenu className=" flex w-auto items-center justify-between py-6 lg:px-8">
            <NavigationMenuList className="hidden lg:flex">
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link to={pageRoutes.ABOUT}>About</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link to="/features">Features</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link to="/contact-us">Contact</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <Hamburger />
        </div>
      </div>
    </header>
  );
};

export default Header;
