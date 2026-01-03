import { Button } from "./Buttons";
import { useState } from "react";

function Sidebar() {
  const options = ["All", "X", "Youtube", "Instagram"];
  const [Selected, setSelected] = useState("All");
  return (
    <div className="z-40 h-full w-64 p-2 fixed shadow-indigo-600  bg-indigo-100 top-0 left-0 flex flex-col gap-2 shadow-2xl ">
      <div className="flex flex-row gap-2  items-center bg-indigo-100   h-10 mt-2.5 ">
        <img
          className="w-10 h-10 ml-2 mt-1 "
          src="https://static.thenounproject.com/png/2023630-200.png"
        />
        <h4 className="font-bold text-2xl ml-1 text-indigo-500">Share Brain</h4>
      </div>
      <div className="flex flex-col gap-6 mt-10 bg-indigo-100 ">
        {" "}
        {options.map((option) => (
          <div className="flex flex-col  text-cyan-700  ">
            <button
              onClick={() => {
                setSelected(option);
              }}
              className={` transition-all bg-indigo-100  rounded-lg py-1.5 cursor-pointer   text-center text-lg font-stretch-condensed  ${
                Selected === option
                  ? " text-indigo-500 font-semibold"
                  : "bg-gray-300 text-gray-700"
              }`}
            >
              {option}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
