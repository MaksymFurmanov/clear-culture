import Image from "next/image";
import { useRouter } from "next/navigation";
import { logout } from "@/src/lib/actions/user/auth";

export default function LogOutBtn() {
  const router = useRouter();

  return (
    <button
      className={"flex justify-start items-center gap-4 w-full cursor-pointer rounded px-4 py-2 my-3 hover:bg-gray-200"}
      onClick={async () => {
        await logout();
        router.refresh();
      }}
    >
      <Image src={"/img/sidebar/logout.svg"}
             alt={""}
             width={30}
             height={30}
      />
      <p className={"text-lg"}>
        Log out
      </p>
    </button>
  );
}
