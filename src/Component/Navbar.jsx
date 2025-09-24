import React from "react";

const Navbar = () => {
  return (
    <div className="bg-white">
      <div className="navbar bg-base-100 sm:max-w-[1300px] sm:mx-auto">
        <div className="navbar-start">
          <a className="text-xl font-bold text-nowrap">CS — Ticket System</a>
        </div>

        <div className="navbar-end">
          <div className=" hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>FAQ</a>
              </li>
              <li>
                <a>Changelog</a>
              </li>
              <li>
                <a>Blog</a>
              </li>
              <li>
                <a>Download</a>
              </li>
              <li>
                <a>Contact</a>
              </li>
            </ul>
          </div>
          <a className="btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
            + New Ticket
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
