"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import PasswordInput from "@/src/features/auth/PasswordInput";
import type { RegisterInput } from "@/src/features/auth/sign-up/sign-up.schema";
import { startDemoSession } from "@/src/lib/actions/user/auth";

export default function SignUpForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { isSubmitting }
  } = useForm<RegisterInput>();

  async function onSubmit() {
    // Demo sign-up accepts arbitrary or empty credentials. Real registration remains in registerUser.
    await startDemoSession();
    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}
          className={"flex flex-col gap-3 w-2/3 mt-4 mx-auto"}>
      <div>
        <label className={"block mb-2"}>Name:</label>
        <input className={"w-full bg-gray-200 rounded-xl py-2 px-4"}
               {...register("name")}
               placeholder={"Name"}
        />
      </div>

      <div>
        <label className={"block mb-2"}>Email:</label>
        <input className={"w-full bg-gray-200 rounded-xl py-2 px-4"}
               {...register("email")}
               placeholder={"Email"}
        />
      </div>

      <PasswordInput label={"Password"} {...register("password")} />

      <PasswordInput label={"Confirm Password"} {...register("confirmPassword")} />

      <button className={"py-2 px-16 bg-black rounded-full text-white cursor-pointer disabled:bg-gray-500 mt-4"}
              type={"submit"}
              disabled={isSubmitting}
      >
        Sign Up
      </button>
    </form>
  );
}
