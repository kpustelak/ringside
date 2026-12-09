import Image from "next/image";
import {Fightlist} from "@/app/components/fightlist";
import {Login} from "@/app/components/Login";

export default function Home() {
  return (
      <div>
        <Login />
        <Fightlist />
      </div>
  );
}
