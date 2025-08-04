import { axiosPublic } from "@/lib/axios.config";
import { useQuery } from "@tanstack/react-query";

export const useGetPrice = () => {
  const { data } = useQuery({
    queryKey: ["price"],
    queryFn: async () => {
      try {
        const res = await axiosPublic.get("/cms/page/pricing");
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
  return { pricedata: data?.data };
};
