import React, { useState } from "react";
import Navbar from "./Navbar/Navbar";
import Topbar from "./Topbar/Topbar";
import { Link } from "react-router-dom";
import Logo from "../../assets/logo.png";
import "./Header.css";

import Location from "../../assets/location.png";
import Call from "../../assets/call.png";
import Toolfree from "../../assets/toll-free.png";

import MenuIcon from "../../assets/menu-icon.png";
import CloseMenuIcon from "../../assets/close-icon.png";

export default function Header() {
  const [activeMenu, setActiveMenu] = useState(false);
  return (
    <section className="header-main-sec">
      {/* respnsive contacts */}
      <div className="responsive-header-inner-main">
        <div className="responsive-contacts-sec">
          <Link to="/">
            <span>
              <img src={Location} alt="Location" />
            </span>
            <p>4340 Hwy 7 E, Markham, ON L3R 1L9</p>
          </Link>
          <Link to="tel:9057520881">
            <span>
              <img src={Call} alt="Call Icon" />
            </span>
            <p>(905) 752-0881</p>
          </Link>
          <Link to="tel:8667981346">
            <span>
              <img src={Toolfree} alt="Tool Free" />
            </span>
            <p>Sales : (866) 798-1346</p>
          </Link>
        </div>
      </div>
      <div className="container">
        {/* desktop inner */}
        <div className="header-inner-sec">
          <div className="logo-sec">
            <Link to="/">
              <img src={Logo} alt="" />
            </Link>
          </div>
          <div className="nav-top-sec">
            <Topbar />
            <Navbar activeMenu={activeMenu} />
          </div>
          {/* nav icon responsive */}
          <button
            className="nav-btn-responsive"
            onClick={() => setActiveMenu(!activeMenu)}
          >
            <img src={MenuIcon} alt="" />
          </button>
        </div>
      </div>
      {/* close icon responsive */}
      <button
        className={`close-nav-icon-responsive ${activeMenu ? "active-closed-btn-menu" : ""}`}
        onClick={() => setActiveMenu(null)}
      >
        <img src={CloseMenuIcon} alt="" />
      </button>
    </section>
  );
}
