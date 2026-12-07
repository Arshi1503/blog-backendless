import { useAuth } from "@/stores/useAuth";
import { useNavigate } from "react-router";
import { type LoginSchema } from "@/schemas/auth";
import { axiosInstance } from "@/lib/axios";
import { useMutation } from "@tanstack/react-query";

function useLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (values: LoginSchema) => {
      return await axiosInstance.post("/users/login", {
        login: values.email,
        password: values.password,
      });
    },
    onSuccess: (response) => {
      login({
        name: response.data.name,
        email: response.data.email,
        objectId: response.data.objectId,
        userToken: response.data["user-token"],
      });
      alert("login success");
      navigate("/");
    },
    onError: () => {
      alert("Login Failed");
    },
  });
}

export default useLogin;
