import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router";

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col gap-5 justify-center items-center">
      <h1 className="text-2xl text-red-500">
        You are not authorized to view this page
      </h1>

      <div className="flex gap-4">
        {/* Signin Redirect */}
        <Link to="/sign-in">
          <Button className="text-white">Sign In First</Button>
        </Link>

        {/* Go Back Button */}
        <Button
          variant="outline"
          onClick={() => navigate(-1)} // Go back one step in history
        >
          Go Back
        </Button>
      </div>
    </div>
  );
};

export default Unauthorized;
