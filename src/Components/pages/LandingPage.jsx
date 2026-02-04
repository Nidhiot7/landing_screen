import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex h-full bg-[#E7F2EF] flex-col justify-end w-[295px]">
      <div className="m-[25px]">
        <h2 className="text-[20px]">Welcome to PopX</h2>
        <p className="text-[13px] text-gray-777 ">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. At, provident.
        </p>

        <Button
          className="bg-[#8C00FF] p-[12px] w-[250px] hover:text-white-900 border-none cursor-pointer mt-[10px] rounded-[6px]"
          onClick={() => navigate("/signup")}
        >
          Create Account
        </Button>

        <Button
          className="bg-[#BB8ED0] p-[12px] w-[250px] font-[700] border-none cursor-pointer mt-[10px] rounded-[6px]"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </Button>
      </div>
    </div>
  );
}
export default LandingPage;
