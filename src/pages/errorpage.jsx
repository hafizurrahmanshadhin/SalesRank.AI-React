import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button"; // if you're using ShadCN
import { AlertTriangle } from "lucide-react";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4 text-center">
      <AlertTriangle className="w-16 h-16 text-yellow-500 mb-4" />
      <h1 className="text-5xl font-bold text-gray-800 mb-2">404</h1>
      <p className="text-lg text-gray-600 mb-6">
        Oops! The page you're looking for doesn't exist.
      </p>
      <Button onClick={() => navigate("/")} className="px-6 py-2 text-white">
        Go Home
      </Button>
    </div>
  );
}
