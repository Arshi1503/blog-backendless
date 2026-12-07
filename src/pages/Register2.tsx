import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type RegisterSchema, registerSchema } from "@/schemas/auth";
import useRegister from "@/hooks/api/useRegister";

function Register2() {
  const {isPending, mutate} = useRegister();
 
  const { register, handleSubmit, formState } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const handleRegister = (value: RegisterSchema) => {
    mutate(value)
  }
  return (
    <div className="flex h-screen items-center justify-center">
      <form
        onSubmit={handleSubmit(handleRegister)}
        className="min-w-xl space-y-4 border border-black p-8"
      >
        <h1 className="text-center text-2xl font-bold">Register Page</h1>
        <div>
          <label htmlFor="name">Name</label>
          <input
            className="w-full border border-black p-2"
            type="text"
            placeholder="John Doe"
            {...register("name")}
          />
          {formState.errors.name ? (
            <p className="text-red-500">{formState.errors.name.message}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            className="w-full border border-black p-2"
            type="email"
            placeholder="john@example.com"
            {...register("email")}
          />
          {formState.errors.email ? (
            <p className="text-red-500">{formState.errors.email.message}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            className="w-full border border-black p-2"
            type="password"
            placeholder="Your password"
            {...register("password")}
          />
          {formState.errors.password ? (
            <p className="text-red-500">{formState.errors.password.message}</p>
          ) : null}
        </div>
        <button
          className="w-full border border-black py-2 hover:cursor-pointer"
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Loading" : "Register"}
        </button>
      </form>
    </div>
  );
}

export default Register2;
