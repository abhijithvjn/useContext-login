import { Outlet } from "react-router";
import Header from "../Header";
import Footer from "../Footer";
import Context from "../Context";
import { Toaster } from "react-hot-toast";

const Layout = () => {
  return (
    <Context>
      <Header />
      <main className="flex flex-col min-h-[calc(100vh-84px)] h-auto">
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-center" reverseOrder={false} />
    </Context>
  );
};

export default Layout;
