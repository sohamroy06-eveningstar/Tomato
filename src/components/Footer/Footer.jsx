import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";
function Footer() {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum
            voluptatibus a, quisquam odit molestiae tenetur amet? Praesentium
            distinctio, dolor laudantium maiores officiis aspernatur consequatur
            natus repellat voluptatibus, tenetur molestiae repellendus!
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
          </div>
        </div>
        <div className="footer-content-right">
          <h2>COMPANY</h2>
          <ul>
            <li>home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-content-center">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+91000000456</li>
            <li>tomato2003@gmail.com</li>
          </ul>
        </div>
      </div>

      <hr />
      <p className="footer-copyright">
        Copyright © 2025 Tomato.com - All rights reserved.
      </p>
    </div>
  );
}

export default Footer;
