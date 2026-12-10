import Image from "next/image";
import {Fightlist} from "@/components/fightlist";
import {Login} from "@/components/Login";
import {BattleDetails} from "@/components/BattleDetails";

export default function Home() {
  return (
      <div>
        <Login />
        <Fightlist />
          <BattleDetails />
      </div>
  );
}
