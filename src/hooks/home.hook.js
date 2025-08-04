import { axiosPublic } from "@/lib/axios.config";
import { useQuery } from "@tanstack/react-query";

export const useGetHomeData = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["homedata"],
    queryFn: async () => {
      try {
        const res = await axiosPublic.get("/cms/page/home");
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
  return { homedata: data?.data, isLoading };
};

export const useGetFooter = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["footer"],
    queryFn: async () => {
      try {
        const res = await axiosPublic.get("/cms/header-footer");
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
  return { footer: data?.data, isLoading };
};

export const useGetNavbar = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["navbar"],
    queryFn: async () => {
      try {
        const res = await axiosPublic.get("/cms/header-footer");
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
  return { navbarData: data?.data, isLoading };
};
