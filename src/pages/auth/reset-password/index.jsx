import { useForm } from "react-hook-form";
import img from "../../../assets/authbg.png";
import logo from "../../../assets/logo2.png";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema } from "@/schemas/auth.schema";
import { Button } from "@/components/ui/button";
import { MoveLeft } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Link, useSearchParams } from "react-router";
import { Input } from "@/components/ui/input";
import frimg from "../../../assets/reset.png";
import { useResetPassword } from "@/hooks/auth.hook";

const ResetPassword = () => {
  const form = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const { mutate, isPending: isLoading } = useResetPassword();

  const [params] = useSearchParams();
  const token = params.get("token");
  const email = params.get("email");

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${img})` }}
    >
      <header className="w-full py-4 fixed top-0 left-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <img src={logo} alt="Logo" className="h-10" />
        </div>
      </header>

      <div className="flex items-center justify-center min-h-screen pt-20">
        <div className="p-8 rounded-lg w-full max-w-md">
          <div className="text-center">
            <img src={frimg} alt="Reset" className="max-w-sm mx-auto" />
            <h1 className="text-primary text-[32px] font-bold leading-[24px] py-2">
              Set new password
            </h1>
            <p className="text-sm">
              Your new password must be different from previously used ones.
            </p>
          </div>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit((values) => {
                if (!email || !token) return;
                mutate({ ...values, email, token });
              })}
              className="space-y-4 w-full"
            >
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="New password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="Confirm new password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                className="w-full h-12 text-white"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Resetting..." : "Reset Password"}
              </Button>
            </form>
          </Form>

          <div className="flex justify-center py-5">
            <p className="text-foreground/70 space-x-2 flex items-center">
              <MoveLeft />
              <Link to="/sign-in" className="font-medium">
                Back to log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
