import React from "react";
import Location from "../../../assets/location.png";
import Call from "../../../assets/call.png";
import Toolfree from "../../../assets/toll-free.png";
import Facebook from "../../../assets/fb.png";
import Twitter from "../../../assets/tw.png";
import Youtube from "../../../assets/yt.png";
import { Link } from "react-router-dom";

export default function Topbar() {
  return (
    <div className="topbar-sec-inr">
      <div className="topbar-contacts-sec">
        <Link to="/">
          <span>
            <img src={Location} alt="Location" />
          </span>
          4340 Hwy 7 E, Markham, ON L3R 1L9
        </Link>
        <Link to="tel:9057520881">
          <span>
            <img src={Call} alt="Call Icon" />
          </span>
          (905) 752-0881
        </Link>
        <Link to="tel:8667981346">
          <span>
            <img src={Toolfree} alt="Tool Free" />
          </span>
          Sales : (866) 798-1346
        </Link>
        <select name="DealHours">
          <option value="">Dealership Hours</option>
          <option value="">1.00 PM</option>
          <option value="">2.00 PM</option>
          <option value="">3.00 PM</option>
          <option value="">4.00 PM</option>
        </select>
      </div>
      <div className="topbar-right-social-sec">
        <Link to="/">
          <img src={Facebook} alt="" />
        </Link>
        <Link to="/">
          <img src={Twitter} alt="" />
        </Link>
        <Link to="/">
          <img src={Youtube} alt="" />
        </Link>
      </div>
    </div>
  );
}
