"use client";
import { useAuth } from "@/context/authContext";
import { useRouter } from "next/navigation";
import React, { ReactNode, useEffect } from "react";
import Loader from "./Loader";

type Props = {
  children: ReactNode;
};

const ProtectedRoute = ({ children }: Props) => {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="w-full h-screen">
        <Loader />
      </div>
    );
  }

  if (user) {
    return <>{children}</>;
  }

  return <></>;
};

export default ProtectedRoute;
