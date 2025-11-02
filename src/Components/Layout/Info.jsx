import React from "react";
import Container from "../Container";
import Flex from "./../Flex";
import { FaTruck, FaUndo } from "react-icons/fa";
import Two from "../../assets/Two.png";
import Image from "../Image";

const Info = () => {
  return (
    <>
      <div className="bg-hoverC py-5">
        <div className="max-w-screen-2xl mx-auto">
          <Flex className="flex-wrap justify-center md:justify-between gap-5 text-center md:text-left">
            <div className="flex items-center gap-2 w-full sm:w-1/2 md:w-auto justify-center md:justify-start">
              <Image imgSrc={Two} />
              <h2 className="text-[16px] font-medium">Two years warranty</h2>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-1/2 md:w-auto justify-center md:justify-start">
              <FaTruck className="text-xl" />
              <h2 className="text-[16px] font-medium">Free shipping</h2>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-1/2 md:w-auto justify-center md:justify-start">
              <FaUndo className="text-xl" />
              <h2 className="text-[16px] font-medium">Return policy in 30 days</h2>
            </div>
          </Flex>
        </div>
      </div>
    </>
  );
};

export default Info;
