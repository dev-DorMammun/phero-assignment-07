import React from "react";

const Footer = () => {
  return (
    <div className="bg-black footerContainer">
      <div className="section flex flex-col sm:grid sm:grid-cols-5 gap-4 justify-between py-[80px] px-4">
        <div className="space-y-3">
          <h2 className="text-white text-[24px] font-semibold">
            CS — Ticket System
          </h2>
          <p className="text-gray-500">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="text-[20px] font-semibold text-white">Company</h3>
          <div className="space-y-3 text-gray-500">
            <p>About Us</p>
            <p>Our Mission</p>
            <p>Contact Sales</p>
          </div>
        </div>
        <div className="space-y-3">
          <h3 className="text-[20px] font-semibold text-white">Services</h3>
          <div className="space-y-3 text-gray-500">
            <p>Product & Services</p>
            <p>Customer Stories</p>
            <p>Download Apps</p>
          </div>
        </div>
        <div className="space-y-3">
          <h3 className="text-[20px] font-semibold text-white">Information</h3>
          <div className="space-y-3 text-gray-500">
            <p>Privacy Policy</p>
            <p>Terms & Conditions</p>
            <p>Join Us</p>
          </div>
        </div>
        <div className="space-y-3">
          <h3 className="text-[20px] font-semibold text-white">Social Links</h3>
          <div className="space-y-3 text-gray-500">
            <p>
              <i className="fa-brands fa-x-twitter mr-2"></i>Twitter
            </p>
            <p>
              <i className="fa-brands fa-linkedin mr-2"></i>LinkedIn
            </p>
            <p>
              <i className="fa-brands fa-facebook mr-2"></i>Facebook
            </p>
            <p>
              <i className="fa-solid mr-2 fa-envelope"></i>Email
            </p>
          </div>
        </div>
      </div>
      <hr />
      <h3 className="text-center text-white py-5">
        © 2025 CS — Ticket System. All rights reserved.
      </h3>
    </div>
  );
};

export default Footer;
