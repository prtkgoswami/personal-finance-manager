import React from "react";

const Loader = () => {
  return (
    <div className="flex flex-col items-center w-full h-full justify-center">
      <video
        autoPlay
        loop
        muted
        playsInline
        src={"/Money.webm"}
        className="w-60"
      />
      <h2 className="text-3xl uppercase leading-relaxed">
        Loading <span className="font-bold animate-pulse">.</span>
        <span className="font-bold animate-pulse delay-100">.</span>
        <span className="font-bold animate-pulse delay-200">.</span>
      </h2>
    </div>
  );
};

export default Loader;
