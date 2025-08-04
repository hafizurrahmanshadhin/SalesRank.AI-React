import img from "../../../assets/authbg.png";
import logo from "../../../assets/logo2.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useLocation } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignUp } from "@/hooks/auth.hook";

import { useNavigate } from "react-router";
import { signUpFullSchema } from "@/schemas/auth.schema";

const FileUpload = () => {
  const { mutate, isPending } = useSignUp();
  const navigate = useNavigate();
  const location = useLocation();
  const { basicData } = location.state || {};

  const form = useForm({
    resolver: zodResolver(signUpFullSchema),
    defaultValues: {
      ...basicData,
      first_name: "",
      last_name: "",
      phone_number: "",
      linkedin_profile_url: "",
      revenue_generated_year: undefined,
      revenue_generated: "",
      industry_experience: undefined,
      present_club_experience: undefined,
      lead_close_ratio: "",
    },
  });

  const onSubmit = (data) => {
    // Combine basic and additional info
    const fullData = { ...basicData, ...data };
    mutate(fullData);
  };

  const watchedYear = form.watch("revenue_generated_year");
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
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 bg-white p-6 rounded-md shadow-md max-w-2xl w-full"
          >
            <div>
              <h1 className="text-[#0B0B0B] font-manrope text-lg font-bold leading-[26px] tracking-[-0.2px]">
                Upload Your Information
              </h1>
              <p>Add your Information's here</p>
            </div>
            <div className="flex gap-4">
              <FormField
                control={form.control}
                name="first_name"
                render={({ field }) => (
                  <FormItem className="w-1/2">
                    <FormLabel>First Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="First Name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="last_name"
                render={({ field }) => (
                  <FormItem className="w-1/2">
                    <FormLabel>Last Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Last Name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="phone_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Phone Number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="linkedin_profile_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>LinkedIn Profile</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="https://..." />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-4">
              <FormField
                control={form.control}
                name="revenue_generated"
                render={({ field }) => (
                  <FormItem className="w-1/2">
                    <FormLabel>
                      Revenue Generated{" "}
                      {watchedYear ? `(in ${watchedYear})` : ""}
                    </FormLabel>

                    <FormControl>
                      <Input {...field} placeholder="e.g. $100K" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="revenue_generated_year"
                render={({ field }) => (
                  <FormItem className="w-1/2">
                    <FormLabel>Year</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="2024" type="number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex gap-4">
              <FormField
                control={form.control}
                name="industry_experience"
                render={({ field }) => (
                  <FormItem className="w-1/2">
                    <FormLabel>Industry Experience </FormLabel>
                    <FormControl>
                      <Input {...field} type="number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="present_club_experience"
                render={({ field }) => (
                  <FormItem className="w-1/2">
                    <FormLabel>President Club Experience</FormLabel>
                    <FormControl>
                      <Input {...field} type="number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="lead_close_ratio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Lead Close Ratio</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="e.g. 25%" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" disabled={isPending} className="w-full mt-4">
              {isPending ? "Submitting..." : "Complete Sign Up"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default FileUpload;
