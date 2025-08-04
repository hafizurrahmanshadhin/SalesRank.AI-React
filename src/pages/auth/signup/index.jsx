import img1 from "../../../assets/signin.png";
import logo from "../../../assets/logo2.png";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLocation } from "react-router";
import { Link } from "react-router";
import { useSignUp } from "@/hooks/auth.hook";
import Googleicon from "@/assets/googleicon";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpBasicSchema } from "@/schemas/auth.schema";

const Signup = () => {
  const { isPending } = useSignUp();
  const location = useLocation();
  const navigate = useNavigate();
  const role = location.state?.role || "sales_professional";

  const form = useForm({
    resolver: zodResolver(signUpBasicSchema),
    defaultValues: {
      user_name: "",
      email: "",
      password: "",
      password_confirmation: "",
      role: role,
    },
  });
  console.log("signUpBasicSchema", typeof signUpBasicSchema, signUpBasicSchema);

  const { handleSubmit, watch } = form;

  const onSubmit = (data) => {
    navigate("/file-upload", {
      state: {
        basicData: data,
      },
    });
  };

  return (
    <div className="max-h-screen">
      <div className="flex">
        <div className="flex-1 w-full px-5 py-5">
          <div>
            <img src={logo} alt="Logo" />
          </div>
          <div className="min-h-screen flex items-center justify-center">
            <div className="max-w-xl w-full">
              <div className="text-start">
                <h1 className="text-primary text-[32px] font-semibold">
                  Sign up
                </h1>
                <p className="text-[#535862] text-[16px] py-5">
                  Start your 30-day free trial.
                </p>
              </div>

              <Form {...form}>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-4 w-full max-w-md"
                >
                  <FormField
                    control={form.control}
                    name="user_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name*</FormLabel>
                        <FormControl>
                          <Input placeholder="name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Email */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email*</FormLabel>
                        <FormControl>
                          <Input placeholder="Email Address" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Password */}
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            placeholder="Password"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password_confirmation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirm Password*</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            placeholder="Confirm Password"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="mt-5 flex flex-col gap-5">
                    <Button
                      disabled={isPending}
                      type="submit"
                      className="w-full h-12 text-white"
                    >
                      {isPending ? "Next..." : "Next"}
                    </Button>

                    <Button className="w-full h-12 bg-white" type="submit">
                      <Googleicon />
                      Sign in with Google
                    </Button>
                  </div>
                </form>
              </Form>

              <div className="flex justify-center py-5">
                <p className="text-foreground/70">
                  <span>Already have an account?</span>{" "}
                  <Link to="/sign-in" className="font-medium text-primary">
                    Log In
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full bg-[#F5F5F5]">
          <img
            src={img1}
            alt="Side Banner"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Signup;
