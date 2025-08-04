import { axiosPublic } from "@/lib/axios.config";
import { useMutation, useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const useGetUserData = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["userdata"],
    queryFn: async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await axiosPublic.get("/user/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        return res?.data;
      } catch (error) {
        throw {
          response: {
            data: error?.response?.data?.message || {
              message: "Network error",
            },
          },
        };
      }
    },
  });
  return { userdata: data?.data, isLoading };
};

// export const useUpdateUserProfile = () => {
//   return useMutation({
//     mutationFn: async (formData) => {
//       const token = localStorage.getItem("token");
//       if (!token) {
//         throw new Error("No token found");
//       }
//       const res = await axiosPublic.post("/user/update-profile", formData, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "multipart/form-data",
//         },
//       });
//       return res.data;
//     },
//     onError: (error) => {
//       console.error("Update profile error:", error);
//     },
//   });
// };

export const useUpdateUserProfile = () => {
  const mutation = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPublic.post("/user/update-profile", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return res.data;
    },
    onSuccess: (data) => {
      toast.success(data.message || "Profile updated successfully!");
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong");
      console.error("Update profile error:", error);
    },
  });

  return {
    updateUser: mutation.mutate,
    isLoading: mutation.isLoading,
  };
};
