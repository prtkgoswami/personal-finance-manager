import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";
import React from "react";

const TransactionsDashboard = () => {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen w-full">
        <Sidebar />
        <div className="flex flex-1 justify-center items-center text-6xl font-semibold uppercase text-foreground/40">
          Transactions Dashboard
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default TransactionsDashboard;
