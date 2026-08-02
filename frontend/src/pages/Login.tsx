import React from "react";

const register = () => {
  return (
    <>
      <div className="flex max-w-screen h-screen bg-[#F8FAFCf] overflow-y-hidden">
        <div className="hidden lg:flex w-1/2 h-screen bg-[#0F172A] ">
          <div className="absolute w-50 h-50 rounded-full bg-[#1D4ED8] p-1 opacity-22 top-14 left-14"></div>
          <div className="absolute w-60 h-60 rounded-full bg-[#7C3AED] p-1 opacity-18 top-24 left-76"></div>
          <div className="absolute w-50 h-50 rounded-full bg-[#22C55E] p-1 opacity-14 top-94 ml-41"></div>
          <div className="relative text-white top-24 left-16">
            <h2 className="text-6xl [word-spacing:8px]">Stay organized.</h2>
            <h2 className="text-6xl [word-spacing:8px] mt-2">Finish faster.</h2>
            <p className="text-[18px] mt-1">
              A modern productivity space for tasks, deadlines, and focus.
            </p>
            <div className="flex mt-5 gap-5">
              <div className="w-fit p-2 bg-[#1E293B] rounded-3xl text-[14px]">
                ⚡Productivity
              </div>
              <div className="w-fit p-2 bg-[#1E293B] rounded-3xl text-[14px]">
                🎯 Goals
              </div>
              <div className="w-fit p-2 bg-[#1E293B] rounded-3xl text-[14px]">
                📋 Tasks
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-screen lg:w-1/2 h-screen bg-[#F8FAFC] justify-center items-center ">
          <div className="md:w-120 lg:w-130 h-[85%] bg-[#ffffff] border-2 border-[#E2E8F0] shadow-md rounded-2xl flex flex-col">
            <div className="flex flex-col ml-5 p-5">
              <h1 className="text-black text-[30px] font-semibold mt-2">
                Welcome Back
              </h1>
              <p className="text-[15px] text-[#64748B]">
                Sign in to continue to your dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default register;
