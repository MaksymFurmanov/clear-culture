"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import PasswordInput from "@/src/features/auth/PasswordInput";
import { LoginInput } from "@/src/features/auth/log-in/login.schema";
import { startDemoSession } from "@/src/lib/actions/user/auth";

export default function LoginForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
  } = useForm<LoginInput>();

  const onSubmit = async () => {
    // The demo session skips credentials. The real credential action remains available.
    await startDemoSession();
    router.push("/");
    router.refresh();
  };

  return (
    <form
      className="flex flex-col w-2/3 mt-4 mx-auto"
      onSubmit={handleSubmit(onSubmit)}
    >
      <label className="block">
        Email:
      </label>
      <input className={"my-2 py-3 px-4 bg-gray-200 rounded-xl"}
             type={"email"}
             placeholder={"Email"}
             {...register("email")}
      />

      <PasswordInput label={"Password"}
                     {...register("password")}
      />

      <Link className={"mt-2 text-right text-sm text-gray-400 cursor-pointer"}
            href={"/reset-password"}>
        Forgot password?
      </Link>

      <button className={"block mt-4 py-2 px-16 bg-black rounded-full text-white cursor-pointer disabled:bg-gray-500"}
              type={"submit"}
      >
        Log In
      </button>
    </form>
  );
}
