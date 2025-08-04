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
import { signInSchema } from "@/schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGetUserData, useUpdateUserProfile } from "@/hooks/dashboard.hook";

import { useEffect, useRef, useState } from "react";
import { updateProfileSchema } from "@/schemas/updateprofile.schema";

const Mydetails = () => {
  const { userdata, isLoading } = useGetUserData();
  const { updateUser } = useUpdateUserProfile();

  const form = useForm({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      bio: "",
      working_role: "",
      country: "",
      photo: "",
    },
  });

  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  // Pre-fill form once data is available
  useEffect(() => {
    if (userdata) {
      form.reset({
        name: `${userdata?.first_name || ""} ${userdata?.last_name || ""}`,
        email: userdata?.email || "",
        bio: userdata?.profile?.bio || "",
        working_role: userdata?.profile?.working_role || "",
        country: userdata?.profile?.country || "",
        photo: userdata?.profile?.photo || "",
      });

      setPreview(userdata?.avatar || "");
    }
  }, [userdata]);

  const handleUploadClick = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const onSubmit = (data) => {
    console.log("Submitting data:", data);
    const formData = new FormData();
    const [firstName = "", lastName = ""] = data.name.split(" ");

    formData.append("first_name", firstName);
    formData.append("last_name", lastName);

    formData.append("email", data.email);
    formData.append("bio", data.bio);
    formData.append("working_role", data.working_role);
    formData.append("country", data.country);

    if (file) {
      formData.append("photo", file);
    }
    console.log("Submitting data:", data);
    console.log("Sending FormData:", [...formData.entries()]);
    updateUser.mutate(formData);
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-white shadow-md rounded-lg">
      <div className="py-5 flex justify-between items-center border-b">
        <div>
          <h1 className="text-lg font-semibold text-primary">Personal Info</h1>
          <p className="text-sm text-muted-foreground">
            Update your photo and personal details here.
          </p>
        </div>
      </div>

      <div className="py-6 space-y-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Name */}
            <div className="flex items-center gap-6 border-b py-5">
              <FormLabel className="w-1/3 text-primary">Full Name</FormLabel>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="w-1/3">
                    <FormControl>
                      <Input placeholder="Enter your name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Email */}
            <div className="flex items-center gap-6 border-b py-5">
              <FormLabel className="w-1/3 text-primary">
                Email Address
              </FormLabel>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="w-1/3">
                    <FormControl>
                      <Input placeholder="Enter your email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Photo */}
            <div className="flex items-center gap-6 border-b py-5">
              <FormLabel className="w-1/3 text-primary">
                Your Photo
                <p className="text-sm text-primary-foreground">
                  This will be displayed on your profile.
                </p>
              </FormLabel>
              <div className="flex items-center gap-4 w-2/3">
                <div className="h-20 w-20 bg-gray-200 rounded-md border border-dashed overflow-hidden">
                  {preview ? (
                    <img
                      src={preview}
                      alt="Preview"
                      className="object-cover h-full w-full"
                    />
                  ) : (
                    <span className="text-gray-400 text-sm">Preview</span>
                  )}
                </div>

                <div
                  onClick={handleUploadClick}
                  className="w-[42%] border-2 border-dashed border-gray-300 py-10 rounded-md flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100"
                >
                  <p className="text-sm text-primary-foreground">
                    Click to upload
                  </p>
                  <p className="text-xs text-gray-500">
                    JPG, PNG, GIF (max 2MB)
                  </p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </div>
              </div>
            </div>

            {/* Role */}
            <div className="flex items-center gap-6 border-b py-5">
              <FormLabel className="w-1/3 text-primary">Role</FormLabel>
              <FormField
                control={form.control}
                name="working_role"
                render={({ field }) => (
                  <FormItem className="w-1/3">
                    <FormControl>
                      <Input placeholder="Enter your role" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Country */}
            <div className="flex items-center gap-6 border-b py-5">
              <FormLabel className="w-1/3 text-primary">Country</FormLabel>
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem className="w-1/3">
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select your country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="us">United States</SelectItem>
                          <SelectItem value="uk">United Kingdom</SelectItem>
                          <SelectItem value="ca">Canada</SelectItem>
                          <SelectItem value="au">Australia</SelectItem>
                          <SelectItem value="in">India</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Submit */}
            <div className="flex justify-end pt-4">
              <Button type="submit" variant="default" className="text-white">
                Save Changes
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Mydetails;
