// customHooks/useLogin.js
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { AuthContext, LoggedInContext } from "../components/Context/context";
import { apiFetch } from "../utilities/fetcher";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { pageRoutes } from "../constants/pageRoutes";
export const useLogin = () => {
  const navigate = useNavigate();
  const form = useForm({
    mode: "onChange",
    defaultValues: {
      username: "emilys",
      password: "emilyspass",
    },
  });
  const { saveToken } = useContext(AuthContext);
  const { setIsloggedin } = useContext(LoggedInContext);

  const onSubmit = async (data) => {
    try {
      const res = await apiFetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: data?.username,
          password: data?.password,
        }),
      });
      saveToken(res.accessToken);
      setIsloggedin(true);
      toast.success("Login successful.");
      form.reset({ username: "", password: "" });

      navigate(pageRoutes.ABOUT, { replace: true });
    } catch (error) {
      console.log(error);
    }
  };

  return { form, onSubmit };
};
