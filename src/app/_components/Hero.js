"use client";
import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RegisterLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { useRouter } from "next/navigation";
function Hero() {
  const { user } = useKindeBrowserClient();
  const router = useRouter();
  const isAuthenticated = Boolean(user);
  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, router]);
  return (
    <div>
      <div className="text-center mt-20 max-w-3xl m-auto">
        <h1 className=" text-[40px] md:text-[60px] text-[#039C96]">
          Make scheduling effortless
        </h1>
        <h1 className="text-[30px] text-slate-400">
          {" "}
          our smart scheduling tool helps you find the perfect time in
          seconds{" "}
        </h1>

        <div className="mt-5 p-5">
          <RegisterLink className="inline-flex items-center justify-center rounded-md bg-[#039C96] px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-[#039C96]/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            Sign Up With Email
          </RegisterLink>
        </div>
      </div>
    </div>
  );
}

export default Hero;
