import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useLogin } from "../../customHooks/useLogin";
import { Navigate, useNavigate } from "react-router";
import { pageRoutes } from "../../constants/pageRoutes";
import { useContext } from "react";
import { LoggedInContext } from "../../components/Context/context";

const Login = () => {
  const { form, onSubmit } = useLogin();
  const navigate = useNavigate();

  const { isloggedin } = useContext(LoggedInContext);

  if (isloggedin) {
    return <Navigate to={pageRoutes.ABOUT} replace />;
  }

  return (
    <div className="flex min-h-full max-w-md mx-auto items-center justify-center">
      {/* Card container */}
      <div className="w-full rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-semibold text-gray-800 font-gothic">
          Login
        </h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Username */}
            <FormField
              control={form.control}
              name="username"
              rules={{
                required: "Username is required",
                minLength: { value: 3, message: "At least 3 characters" },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-montserrat">Username</FormLabel>
                  <FormControl>
                    <Input placeholder="Your name" {...field} className="font-montserrat" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Password */}
            <FormField
              control={form.control}
              name="password"
              rules={{
                required: "Password is required",
                minLength: { value: 3, message: "At least 3 characters" },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-montserrat">Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter your password"
                      {...field} className="font-montserrat"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <button
              type="submit"
              className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50 font-montserrat font-semibold text-sm"
              disabled={form.formState.isSubmitting}
            >
              Login
            </button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Login;
