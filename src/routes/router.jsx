import CalenderShedular from "@/components/dashboard/calender";
import Draft from "@/components/dashboard/inbox/draft";
import Sent from "@/components/dashboard/inbox/sent";
import Spam from "@/components/dashboard/inbox/spam";
import Trash from "@/components/dashboard/inbox/trash";
import { Calendar } from "@/components/ui/calendar";
import DashboardLayout from "@/layout/dashboard-layout";
import InboxLayout from "@/layout/dashboard-layout/inbox";

import SettingsLayout from "@/layout/dashboard-layout/settings-layout";
import Mainlayout from "@/layout/MainLayout";
import CheckMail from "@/pages/auth/check-mail";
import FileUpload from "@/pages/auth/file-upload";
import ForgetPassword from "@/pages/auth/forget-password";
import Join from "@/pages/auth/join";
import ResetPassword from "@/pages/auth/reset-password";
import Signin from "@/pages/auth/signin";
import Signup from "@/pages/auth/signup";
import Candidate from "@/pages/dashboard/candidate";
import CandidateDetails from "@/pages/dashboard/candidate-details";
import Dashboard from "@/pages/dashboard/dashboard";
import Hirierdashboard from "@/pages/dashboard/hirierdashboard";
import Inbox from "@/pages/dashboard/inbox/inbox";

import Onboarding from "@/pages/dashboard/onboarding";
import Salesdashboard from "@/pages/dashboard/salesdashboard";
import Setting from "@/pages/dashboard/settings";
import Settings2 from "@/pages/dashboard/settings2";
import NotFoundPage from "@/pages/errorpage";
import About from "@/pages/main/about";
import Aicoach from "@/pages/main/aicoach";
import Consulting from "@/pages/main/consulting";
import Home from "@/pages/main/Home";
import Pricing from "@/pages/main/pricing";
import { createBrowserRouter, Navigate } from "react-router";
import ProtectedRoute from "./private-router";
import Unauthorized from "@/pages/Unauthorized";
import RoleBasedRoute from "./roleprotectedroute";
import CandidateCalendarScheduler from "@/components/dashboard/candidateCalender";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "pricing",
        element: <Pricing />,
      },
      {
        path: "ai-Coach",
        element: <Aicoach />,
      },
      {
        path: "consulting",
        element: <Consulting />,
      },
    ],
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          {
            element: <RoleBasedRoute allowedRoles={["hiring_company"]} />,
            children: [
              { path: "hiring_company", element: <Candidate /> },
              {
                path: "onboarding",
                element: <Onboarding />,
              },
              {
                path: "inbox",
                element: <InboxLayout />,
                children: [
                  { index: true, element: <Inbox /> },
                  {
                    path: "/dashboard/inbox/sent",
                    element: <Sent />,
                  },
                  {
                    path: "/dashboard/inbox/draft",
                    element: <Draft />,
                  },
                  {
                    path: "/dashboard/inbox/spam",
                    element: <Spam />,
                  },
                  {
                    path: "/dashboard/inbox/trash",
                    element: <Trash />,
                  },
                ],
              },
              {
                path: "details/:id",
                element: <CandidateDetails />,
              },
              {
                path: "calender",
                element: <CalenderShedular />,
              },
              {
                path: "setting",
                element: <SettingsLayout />,
                children: [
                  {
                    index: true,
                    element: <Setting />,
                  },
                ],
              },
            ],
          },
          {
            element: <RoleBasedRoute allowedRoles={["sales_professional"]} />,
            children: [
              {
                path: "candidate",
                element: <Dashboard />,
              },
              {
                path: "candidate-calender",
                element: <CandidateCalendarScheduler />,
              },
              {
                path: "candidate-settings",
                element: <SettingsLayout />,
                children: [
                  {
                    index: true,
                    element: <Settings2 />,
                  },
                ],
              },
              {
                path: "candidate-inbox",
                element: <InboxLayout />,
                children: [
                  { index: true, element: <Inbox /> },
                  // {
                  //   path: "/dashboard/inbox/sent",
                  //   element: <Sent />,
                  // },
                  // {
                  //   path: "/dashboard/inbox/draft",
                  //   element: <Draft />,
                  // },
                  // {
                  //   path: "/dashboard/inbox/spam",
                  //   element: <Spam />,
                  // },
                  // {
                  //   path: "/dashboard/inbox/trash",
                  //   element: <Trash />,
                  // },
                ],
              },
              {
                path: "about",
                element: <About />,
              },
            ],
          },
        ],
      },
    ],
  },

  {
    path: "sign-in",
    element: <Signin />,
  },
  {
    path: "sign-up",
    element: <Signup />,
  },
  {
    path: "forget-password",
    element: <ForgetPassword />,
  },
  {
    path: "check-mail",
    element: <CheckMail />,
  },
  {
    path: "join",
    element: <Join />,
  },
  {
    path: "reset-password",
    element: <ResetPassword />,
  },
  {
    path: "file-upload",
    element: <FileUpload />,
  },

  {
    path: "/dashboard/sales",
    element: <Salesdashboard />,
  },
  // {
  //   path: "/dashboard/hiring",
  //   element: <Hirierdashboard />,
  // },
  {
    path: "*",
    element: <NotFoundPage />,
  },
  {
    path: "/unauthorized",
    element: <Unauthorized />,
  },
]);
