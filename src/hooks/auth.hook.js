import { axiosPrivate, axiosPublic } from "@/lib/axios.config";
import {
  changedPasswordSchema,
  sendOtpSchema,
  signInSchema,
} from "@/schemas/auth.schema";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { useSearchParams } from "react-router";

export const useSignUp = () => {
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: async (payload) => {
      const formData = new FormData();
      Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value);
        }
      });

      const res = await axiosPublic.post("/auth/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    },
    onSuccess: (data) => {
      if (data?.status) {
        toast.success(data.message || "User created successfully");
        navigate("/sign-in");
      } else {
        toast.error(data?.message || "Failed to create user");
      }
    },
    onError: (error, variables, context) => {
      console.log({ error });
      const message = error?.response?.data?.message || "Failed to create user";

      // Optionally handle errors elsewhere
      toast.error(message);
    },
  });

  return { mutate, isPending };
};
export const useSignIn = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const redirectUrl = params.get("redirect");

  const form = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (credentials) => {
      const res = await axiosPublic.post("/auth/login", credentials);
      return res.data;
    },
    onSuccess: (data) => {
      if (data?.status) {
        toast.success(data?.message || "Sign in successfully");

        const token = data?.token;
        const user = data?.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        const role = user?.role;

        if (redirectUrl) {
          navigate(redirectUrl);
        } else if (role === "sales_professional") {
          navigate("/dashboard/candidate");
        } else if (role === "hiring_company") {
          navigate("/dashboard/hiring_company");
        } else {
          navigate("/");
        }
      } else {
        toast.error(data?.message || "Failed to sign in");
      }
    },

    onError: (error) => {
      const message = error?.response?.data?.message;
      if (
        typeof message === "string" &&
        message.toLowerCase().includes("email")
      ) {
        form.setError("email", { message });
      } else {
        toast.error(message || "Failed to sign in");
      }
    },
  });

  return { form, mutate, isPending };
};

// send OTP function

export const useSendOtp = () => {
  const navigate = useNavigate();
  const form = useForm({
    resolver: zodResolver(sendOtpSchema),
    defaultValues: {
      email: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async ({ email }) => {
      const payload = {
        email: email,
        operation: "password",
      };
      const { data } = await axiosPublic.post("/auth/forgot-password", payload);
      return data;
    },
    onSuccess: (data) => {
      if (data.status) {
        navigate("/check-mail", {
          state: { email: form.watch("email") },
        });
        toast.success(data?.message || "OTP sent successfully");
      } else {
        toast.error(data?.message || "Failed to create user");
      }
    },
    onError: (error) => {
      const message = error?.response?.data?.message || error.message;
      toast.error(message || "Failed to send OTP");
    },
  });

  return { form, mutate, isPending };
};

//reset-password

export const useResetPassword = () => {
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: async ({ email, token, password }) => {
      const payload = { email, token, password };
      const { data } = await axiosPublic.post("/auth/reset-password", payload);
      return data;
    },
    onSuccess: (data) => {
      if (data.status) {
        toast.success(data.message || "Password reset successfully");
        navigate("/sign-in");
      } else {
        toast.error(data.message || "Password reset failed");
      }
    },
    onError: (error) => {
      const message = error?.response?.data?.message || error.message;
      toast.error(message || "Something went wrong");
    },
  });

  return { mutate, isPending };
};

//logout

export const useLogout = () => {
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No token found");
      }

      const res = await axiosPublic.post(
        "/auth/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    },
    onSuccess: (data) => {
      if (data?.status) {
        toast.success(data.message || "Logged out successfully");
        localStorage.clear();
        navigate("/sign-in");
      } else {
        toast.error(data?.message || "Logout failed");
      }
    },
    onError: (error) => {
      console.error("Logout error:", error);
      const message = error?.response?.data?.message || "Logout failed";
      toast.error(message);
    },
  });

  return { mutate, isPending };
};

//updatepassword
export const useChangePassword = () => {
  const navigate = useNavigate();

  const form = useForm({
    resolver: zodResolver(changedPasswordSchema),
    defaultValues: {
      current_password: "",
      new_password: "",
      new_password_confirmation: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (formData) => {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No token found");
      }
      const payload = {
        current_password: formData.current_password,
        new_password: formData.new_password,
        new_password_confirmation: formData.new_password_confirmation,
      };

      const { data } = await axiosPublic.patch(
        "/user/update-password",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!data?.success) {
        throw new Error(data?.message || "Reset failed");
      }

      return data;
    },
    onSuccess: (data) => {
      toast.success(data.message || "Password reset successful");
      navigate("/sign-in");
    },
    onError: (error) => {
      const message = error?.response?.data?.message || error.message;
      toast.error(message || "Password reset failed");
    },
  });

  return {
    form,
    mutate,
    isResetting: isPending,
  };
};

//get user profile
export const useGetUser = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["userprofile"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/user/profile");
      return res.data;
    },
    refetchOnWindowFocus: false,
  });

  return { user: data?.data, isLoading };
};
