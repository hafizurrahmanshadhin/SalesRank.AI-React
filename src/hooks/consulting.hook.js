import { axiosPublic } from "@/lib/axios.config";
import { useQuery } from "@tanstack/react-query";

export const useGetConsultingData = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["consultingdata"],
    queryFn: async () => {
      try {
        const res = await axiosPublic.get("/cms/page/consulting");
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
  return { consultingdata: data?.data, isLoading };
};
