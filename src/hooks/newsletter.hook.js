import { axiosPublic } from "@/lib/axios.config";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const useStoreNewsletter = () => {
  //const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: async (payload) => {
      const formData = new FormData();
      Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value);
        }
      });

      const res = await axiosPublic.post("/newsletters/store", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return res.data;
    },

    onSuccess: (data) => {
      if (data?.status) {
        toast.success(data.message || "Newsletter submitted successfully");
        // navigate("/thank-you");
      } else {
        toast.error(data?.message || "Failed to submit newsletter");
      }
    },

    onError: (error) => {
      console.log({ error });
      const message = error?.response?.data?.message || "Something went wrong";
      toast.error(message);
    },
  });

  return { mutate, isPending };
};
