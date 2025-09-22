import React from "react";
import Container from "./../Container";
import { Link } from "react-router-dom";
import Image from "../Image";
import oribe from "../../assets/oribe.png";
import Flex from "../Flex";
import Icon from "../Icon";
import { FaSearch } from "react-icons/fa";
import { FaUser, FaCaretDown,FaCartArrowDown } from "react-icons/fa";

const Header = () => {
  return (
    <>
      <Container>
        <div className="">
          <div className="navbar bg-base-100">
            <div className="navbar-start">
              <div className="dropdown">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost lg:hidden"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {" "}
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h8m-8 6h16"
                    />{" "}
                  </svg>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                >
                  <Link to="/">
                  <li className="text-[14px] hover:font-bold px-6">Home</li>
                </Link>
                <Link to="/shop">
                  <li className="text-[14px] hover:font-bold px-6">Shop</li>
                </Link>
                <Link to="/about">
                  <li className="text-[14px] hover:font-bold px-6">About</li>
                </Link>
                <Link to="/contract">
                  <li className="text-[14px] hover:font-bold px-6">Contract</li>
                </Link>
                <Link to="/journal">
                  <li className="text-[14px] hover:font-bold px-6">Journal</li>
                </Link>
                </ul>
              </div>
              <Image imgSrc={oribe} />
            </div>
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal px-1">
                <Link to="/">
                  <li className="text-[14px] hover:font-bold px-6">Home</li>
                </Link>
                <Link to="/shop">
                  <li className="text-[14px] hover:font-bold px-6">Shop</li>
                </Link>
                <Link to="/about">
                  <li className="text-[14px] hover:font-bold px-6">About</li>
                </Link>
                <Link to="/contract">
                  <li className="text-[14px] hover:font-bold px-6">Contract</li>
                </Link>
                <Link to="/journal">
                  <li className="text-[14px] hover:font-bold px-6">Journal</li>
                </Link>
              </ul>
            </div>
          </div>
        </div>
      </Container>
      <div className="py-7 bg-hoverC">
  <Container>
    <Flex className="flex-wrap items-center justify-between gap-5">
      {/* Category */}
      <div className="flex items-center gap-x-3 w-full sm:w-auto justify-center sm:justify-start">
        <Icon />
        <h2 className="text-[16px] font-medium">Shop by Category</h2>
      </div>

      {/* Search */}
      <div className="relative w-full sm:flex-1">
        <input
          type="text"
          placeholder="Search Products"
          className="p-3 w-full rounded-lg border border-gray-200"
        />
        <FaSearch className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-500" />
      </div>

      {/* Icons */}
      <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-end text-xl">
        <FaUser />
        <FaCaretDown />
        <FaCartArrowDown />
      </div>
    </Flex>
  </Container>
</div>

    </>
  );
};

export default Header;
