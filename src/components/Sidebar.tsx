"use client";
import { authService } from "@/services/authService";
import Link from "next/link";
import React from "react";

const MENU_ITEMS = {
  transactions: { label: "Transactions", path: "/transactions" },
  settings: { label: "Settings", path: "/settings" },
};

const Sidebar = () => {
  const signout = async () => {
    await authService.signOut();
  };

  return (
    <div className="w-70 border-r border-secondary flex flex-col gap-2 py-8 px-5">
      <h2 className="text-2xl font-mono font-semibold uppercase text-shadow-2xl text-shadow-amber-500 px-5">
        Summit
      </h2>
      <div className="flex-1 flex flex-col gap-2 mt-8">
        {Object.entries(MENU_ITEMS).map(([key, { label, path }]) => (
          <Link key={`menu-option-${key}`} href={path}>
            <button className="cursor-pointer w-full text-lg text-foreground/80 hover:bg-secondary/30 transition-colors duration-200 ease-in-out text-left px-5 py-2">
              {label}
            </button>
          </Link>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <button className="cursor-pointer text-lg text-foreground/80 hover:bg-secondary/30 transition-colors duration-200 ease-in-out text-left px-5 py-2">
          User
        </button>
        <button
          className="cursor-pointer text-lg text-foreground/80 hover:bg-secondary/30 transition-colors duration-200 ease-in-out text-left px-5 py-2"
          onClick={signout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
