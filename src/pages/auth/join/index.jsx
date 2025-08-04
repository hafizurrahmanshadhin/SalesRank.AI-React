import { useState } from "react";
import { useNavigate } from "react-router";
import img from "../../../assets/authbg.png";
import logo from "../../../assets/logo2.png";
import { Button } from "@/components/ui/button";
import { MoveLeft } from "lucide-react";
import { Link } from "react-router";
import frimg from "../../../assets/join.png";

const Join = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    console.log("Selected Role:", role);

    navigate("/sign-up", { state: { role } });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${img})` }}
    >
      <header className="w-full py-4 fixed top-0 left-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <img src={logo} alt="Logo" className="h-10" />
        </div>
      </header>

      <div className="flex items-center justify-center min-h-screen pt-20">
        <div className="rounded-lg w-full max-w-md">
          <div className="text-center">
            <img
              src={frimg}
              alt="Choose Account"
              className="max-w-sm mx-auto"
            />
            <h1 className="text-primary text-[32px] font-bold leading-[24px] py-2">
              Choose your account
            </h1>
            <p className="text-sm py-2">
              Choose the right account to get started
            </p>
          </div>

          <div className="flex gap-5 py-8">
            <Button
              className="w-full h-12 text-white"
              onClick={() => handleRoleSelect("sales_professional")}
            >
              As Sales Professional
            </Button>
            <Button
              className="w-full h-12 text-primary hover:text-white bg-[#E6EAF0]"
              onClick={() => handleRoleSelect("hiring_company")}
            >
              As Hiring Company
            </Button>
          </div>

          <div className="flex justify-center py-5">
            <p className="text-foreground/70 space-x-2 flex items-center">
              <MoveLeft />
              <Link to="/sign-in" className="font-medium">
                Back to Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Join;
