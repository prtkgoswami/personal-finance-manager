import React from "react";
import LoginPanel from "./LoginPanel";

const AuthPage = () => {
  return (
    <div className="min-h-screen flex">
      <div className="bg-secondary flex-1 hidden md:block"></div>
      <div className="w-full md:w-[55%] flex flex-col justify-center">
        <LoginPanel />
      </div>
    </div>
  );
};

export default AuthPage;
