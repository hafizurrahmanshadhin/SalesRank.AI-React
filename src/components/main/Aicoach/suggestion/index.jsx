import { Progress } from "@/components/ui/progress";

import Roundedtick from "@/assets/roundedtick";
import Quickaction1 from "@/assets/quickaction1";
import Aicoach1 from "@/assets/aicoach1";
import Aicoach2 from "@/assets/aicoach2";
import Aicoach3 from "@/assets/aicoach3";
import Aicoach4 from "@/assets/aicoach4";
import Aicoach5 from "@/assets/aicoach5";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useChatBot, useGetDownloadData } from "@/hooks/aicoach.hook";
import { User } from "lucide-react";

const Suggestion = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const chatMutation = useChatBot(
    (response) => {
      console.log("AI API Response: ", response);

      const botReply = response.data?.content?.trim();
      const newHistory = response.data?.conversation_history || [];

      if (!botReply) {
        setMessages((prev) => [
          ...prev.slice(0, -1),
          {
            role: "assistant",
            content:
              "I couldn't generate a response to that question. Try rephrasing it!",
          },
        ]);
        return;
      }

      setMessages(newHistory);
    },
    {
      onError: (error) => {
        console.error("Chat API error:", error);
        setMessages((prev) => [
          ...prev.slice(0, -1),
          {
            role: "assistant",
            content:
              error?.response?.data?.message ||
              "Something went wrong. Please try again.",
          },
        ]);
      },
    }
  );

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    const updatedMessages = [...messages, userMessage];

    // Optimistic UI: Show a temporary "thinking" assistant response
    const thinkingMessage = {
      role: "assistant",
      content: "Thinking... (This may take a few seconds)",
      isPlaceholder: true,
    };

    // Set UI state
    setMessages([...updatedMessages, thinkingMessage]);
    setInput("");

    // Trigger API call using the correct updated history
    chatMutation.mutate({
      message: input,
      conversation_history: updatedMessages,
    });
  };
  const handleReset = () => {
    setMessages([]);
    setInput("");
  };

  const [toggles, setToggles] = useState({
    like: false,
    unlike: false,
    save: false,
    voice: false,
  });
  const handleToggle = (key) => {
    setToggles((prev) => {
      const newState = { ...prev, [key]: !prev[key] };
      console.log(`${key.toUpperCase()} ${newState[key] ? "ON ✅" : "OFF ❌"}`);
      return newState;
    });
  };

  const buttons = [
    { key: "reset", icon: <Aicoach1 />, action: "reset" },
    // { key: "like", icon: <Aicoach2 /> },
    // { key: "unlike", icon: <Aicoach3 /> },
    // { key: "save", icon: <Aicoach4 /> },
    { key: "voice", icon: <Aicoach5 /> },
  ];
  //download data
  const { downloadData, isLoading } = useGetDownloadData();
  const handleDownload = () => {
    if (!downloadData) return;

    const url = window.URL.createObjectURL(new Blob([downloadData.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "script.pdf"); // Optional: use real filename if known
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="bg-gradient-to-r from-[#103570] to-blue-600">
      <div className="container py-10 px-4 md:px-0">
        <div>
          <h3 className="text-[#FCE38A] text-lg text-center md:text-left">
            Live Ai Coach
          </h3>
          <h1 className="text-white text-3xl md:text-5xl font-normal leading-tight tracking-[-0.6px] text-center md:text-left">
            Take a Suggestion Coaching
          </h1>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center py-5 gap-8">
          {/* Left Column */}
          <div className="flex-1 ">
            <div className="bg-white p-2 rounded-t">
              <h1>AI Sales Coach</h1>
            </div>
            <div className="bg-[#EFEFEF] p-3 h-[400px] overflow-auto space-y-4">
              {/* {messages.map((msg, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="rounded-full h-8 w-8 bg-[#c4b8b8] mt-1" />
                  <div
                    className={`p-2 rounded-lg max-w-xl ${
                      msg.role === "user" ? "bg-blue-100 ml-auto" : "bg-white"
                    }`}
                  >
                    <p className="text-[16px]">{msg.content}</p>
                  </div>
                </div>
              ))} */}
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-2 ${
                    msg.role === "user" ? "justify-end" : ""
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <div className="mt-1">
                      {/* AI Icon */}
                      <div className="bg-blue-600 text-white p-2 rounded-full">
                        🤖
                      </div>
                    </div>
                  ) : (
                    <div className="mt-1">
                      {/* User Avatar */}
                      <div className="bg-gray-400 h-8 w-8 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  )}

                  <div
                    className={`p-2 rounded-lg max-w-xl ${
                      msg.role === "user" ? "bg-blue-100 ml-auto" : "bg-white"
                    }`}
                  >
                    <p
                      className={`text-[16px] ${
                        msg.isPlaceholder
                          ? "italic text-gray-500 animate-pulse"
                          : ""
                      }`}
                    ></p>
                    <p className="text-[16px]">{msg.content}</p>
                  </div>
                </div>
              ))}

              {chatMutation.isLoading && (
                <div className="flex items-start gap-2">
                  <div className="rounded-full h-8 w-8 bg-[#c4b8b8] mt-1" />
                  <div className="p-2 rounded-lg bg-white max-w-xl">
                    <p className="text-[16px] italic text-gray-500">
                      Thinking... (This may take a few seconds)
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions + Input */}
            <div className="p-3 bg-white rounded-b">
              <div className="flex gap-2 flex-wrap mb-2">
                {[
                  "How do I handle objections?",
                  "Give me a cold email template",
                  "Closing techniques",
                  "Negotiation tips",
                ].map((suggestion) => (
                  <Badge
                    key={suggestion}
                    className="bg-[#EFEFEF] cursor-pointer"
                    onClick={() => {
                      setInput(suggestion);
                      setTimeout(() => handleSend(), 100);
                    }}
                  >
                    {suggestion}
                  </Badge>
                ))}
              </div>

              <div className="flex w-full max-w-2xl items-center space-x-2 py-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything you need"
                />
                <Button
                  onClick={handleSend}
                  disabled={chatMutation.isLoading}
                  className="text-white"
                >
                  {chatMutation.isLoading ? "Sending..." : "Send"}
                </Button>
              </div>
            </div>
          </div>

          {/* AI Coach Images */}
          <div>
            <div className="bg-[#EFEFEF] flex flex-col gap-4 rounded-xl p-4">
              {buttons.map(({ key, icon, action }) => (
                <button
                  key={key}
                  onClick={() =>
                    action === "reset" ? handleReset() : handleToggle(key)
                  }
                  className={`rounded-lg p-2 transition ${
                    toggles[key] ? "bg-green-200" : "bg-white"
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Real-time Analysis */}
          <div className=" ">
            <div className="p-3 rounded-xl bg-[#EFEFEF]">
              <h1 className="text-[32px] font-bold leading-normal">
                Real-time Analysis
              </h1>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <Roundedtick className="w-5 h-5 text-green-500" />
                    <h1 className="text-primary text-[18px] font-semibold leading-[132%]">
                      Confidence Level
                    </h1>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="absolute top-0 left-0 h-full bg-green-500 rounded-full"
                        style={{ width: "60%" }}
                      ></div>
                    </div>
                    <span className="text-primary text-[16px] font-medium">
                      60%
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg mt-2">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <Roundedtick className="w-5 h-5 text-green-500" />
                    <h1 className="text-primary text-[18px] font-semibold leading-[132%]">
                      Confidence Level
                    </h1>
                  </div>

                  <h1 className="text-[#909090] font-lato text-[18px] font-normal leading-[32px]">
                    85% improvement in objection handling
                  </h1>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#EFEFEF] my-5">
              <h1 className="text-[32px] font-bold leading-normal">
                Quick Actions
              </h1>

              <div className="flex flex-col md:flex-row gap-2 py-2">
                <div
                  onClick={handleDownload}
                  className="bg-white rounded-md p-5 w-full"
                >
                  <Quickaction1 />
                  <h1 className="text-primary font-semibold text-md">
                    Generate Script
                  </h1>
                  {/* <button
                    onClick={handleDownload}
                    disabled={isLoading}
                    className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    {isLoading ? "Downloading..." : "Download Script"}
                  </button> */}
                </div>

                <div className="bg-white rounded-md p-5 w-full">
                  <Quickaction1 />
                  <h1 className="text-primary font-semibold text-md">
                    Practice Pitch
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Suggestion;
