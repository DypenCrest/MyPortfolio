import { Outlet } from "react-router";
import Navbar from "../components/Navbar.jsx";
import Contact from "../components/Contact.jsx";

const Layout = () => {
  return (
    <>
      <header>
        <Navbar />
      </header>

      <main>
        <Outlet />
      </main>
      <footer id="footer">
        <Contact />
      </footer>
    </>
  );
};

export default Layout;
