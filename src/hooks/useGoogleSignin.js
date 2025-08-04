import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useNavigate } from "react-router";

export const useGoogleSignIn = () => {
  const navigate = useNavigate();
  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const googleUserInfo = await axios.get(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          }
        );

        const { given_name, family_name, email } = googleUserInfo.data;

        console.log({ given_name, email });

        const response = await axios.post(
          "https://isaiahboyd612.softvencefsd.xyz/auth/socialite-login",
          {
            first_name: given_name,
            last_name: family_name,
            email: email,
          },
          {
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          }
        );

        const { access_token } = response.data.data.token.original;
        localStorage.setItem("token", access_token);

        console.log("Google login successful");
        navigate("/");
      } catch (error) {
        console.error("Google login error:", error);
      }
    },
    onError: () => {
      console.error("Google login failed");
    },
    flow: "implicit",
  });

  return handleGoogleLogin;
};
