import { axiosPrivate } from "@/lib/axios.config";
import { useQuery } from "@tanstack/react-query";

export const useGetCompanyData = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["companydata"],
    queryFn: async () => {
      try {
        const res = await axiosPrivate.get("/company/dashboard/candidates");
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
  return { companydata: data?.data, isLoading };
};
