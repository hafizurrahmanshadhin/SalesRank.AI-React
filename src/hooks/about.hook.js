import { axiosPublic } from "@/lib/axios.config";
import { useQuery } from "@tanstack/react-query";

export const useGetAbout = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["about"],
    queryFn: async () => {
      try {
        const res = await axiosPublic.get("/cms/page/about");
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
  return { about: data?.data, isLoading };
};
