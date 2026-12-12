import Image from "next/image";
import {Fightlist} from "@/components/fightlist";
import {Login} from "@/components/Login";
import {BattleDetails} from "@/components/BattleDetails";
import {FighterProfile} from "@/components/FighterProfile";

export default function Home() {
  return (
      <div>
        <Login />
        <Fightlist />
          <BattleDetails />
          <FighterProfile />
      </div>
  );
}
