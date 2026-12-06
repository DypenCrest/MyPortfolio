import MenuSharpIcon from "@mui/icons-material/MenuSharp";
import React, { useEffect, useState } from "react";

import { Fade } from "react-awesome-reveal";
import { useLocation, useNavigate } from "react-router";
import Sidebar from "./sidebarItems/Sidebar";
import { sidebarItems } from "../assets/data/sidebarData";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 400); // trigger after 50px scroll
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <div
        className={`fixed z-50 w-full lg:flex py-4 justify-between  px-12 items-center transition-all duration-300
    ${scrolled ? "bg-[#5a0000]/10 backdrop-blur-sm shadow-lg" : "bg-transparent"}
  `}
      >
        <div className="flex justify-between items-center    ">
          <Fade delay={300} duration={200}>
            <h1
              className="head-name px-2 py-1 shadow-[0px_0px_5px_2px_#f6ad55] hover:shadow-[0px_0px_30px_10px_#f6ad55] duration-300 rounded-md hover:cursor-pointer text-orange-300 hover:text-orange-100 "
              onClick={() => {
                location.pathname === "/"
                  ? window.scrollTo({ top: 0, behavior: "smooth" })
                  : navigate("/");
              }}
            >
              Dipen Shrestha
            </h1>
          </Fade>

          <button className="hover:text-orange-500 duration-30 lg:hidden">
            <MenuSharpIcon fontSize="large" onClick={handleOpen} />
          </button>
        </div>
        <div className="text-white  space-y-10 py-4 hidden lg:block ">
          <ul className="flex gap-4 px-5 text-center md:text-start">
            <li
              onClick={() => {
                location.pathname === "/"
                  ? scrollToSection("head")
                  : navigate("/");
                handleClose();
              }}
              className="hover:text-orange-500 duration-30 cursor-pointer font-semibold"
            >
              HOME
            </li>
            {sidebarItems.map((item, index) => (
              <li
                key={index}
                className="hover:text-orange-500 duration-30 cursor-pointer font-semibold"
                onClick={() => {
                  item?.title === "Projects"
                    ? navigate("/projects")
                    : location.pathname === "/"
                      ? item?.section()
                      : navigate("/");
                  handleClose();
                }}
              >
                {item.title.toUpperCase()}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Sidebar open={open} handleClose={handleClose} />
    </div>
  );
};

export default Navbar;
