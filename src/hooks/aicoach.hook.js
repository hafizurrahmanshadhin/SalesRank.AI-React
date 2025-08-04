import { axiosPublic } from "@/lib/axios.config";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useGetAicoachData = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["aicoachdata"],
    queryFn: async () => {
      try {
        const res = await axiosPublic.get("/cms/page/ai-coach");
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
  return { aicoachdata: data?.data, isLoading };
};

export const useChatBot = (onSuccessCallback) => {
  return useMutation({
    mutationFn: ({ message, conversation_history }) => {
      return axiosPublic
        .post(
          "/chat/bot",
          { message, conversation_history },
          {
            timeout: 20000,
            headers: {
              "X-AI-Secret": "&9S+xQ#GXEn$4w@",
            },
          }
        )
        .then((res) => res.data);
    },
    onSuccess: (data) => {
      if (onSuccessCallback) {
        onSuccessCallback(data);
      }
    },
    onError: (error) => {
      console.error("Chat API error:", error?.response?.data || error.message);
    },
  });
};

//get download data

export const useGetDownloadData = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["downloadData"],
    queryFn: async () => {
      const res = await axiosPublic.get(
        "/cms/page/ai-coach/documents/download?type=generate_script",
        {
          responseType: "blob", // Important!
        }
      );
      return res;
    },
  });

  return {
    downloadData: data,
    isLoading,
  };
};
