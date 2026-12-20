"use client";
import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RegisterLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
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
          <Button onClick={() => toast.info("Google sign-up is unavailable here.")} className="bg-[#039C96] mr-3 cursor-pointer">
            Sing Up With Google
          </Button>
          <Button onClick={() => toast.info("Facebook sign-up is unavailable here.")} className="bg-[#FEBF2F] cursor-pointer">
            Sing Up With Facebook
          </Button>
        </div>
        <hr className="text-slate-300" />
        <h2>
          <RegisterLink className="text-primary">
            Sign Up With Email
          </RegisterLink>{" "}
        </h2>
      </div>
    </div>
  );
}

export default Hero;
