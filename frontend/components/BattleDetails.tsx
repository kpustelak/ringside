import {FighterCard} from "@/components/FighterCard";
import {TitleWithBody} from "@/components/TitleWithBody";
import {Card} from "@/components/Card";
import {IoMdStar} from "react-icons/io";
import {UserReview} from "@/components/UserReview";

export function BattleDetails(){
    return(
        <div className="flex flex-col gap-4">
            <p className="text-small text-muted-foreground">Wszystkie walki</p>
            <Card className="hidden overflow-x-auto bg-card md:block">
                <div className="flex justify-between px-5 pt-5 text-small text-muted-foreground">
                    <p>18.05.2024 · Rijad, Kingdom Arena</p>
                    <p>Walka o tytuł · Ciężka · 12 rund</p>
                </div>
                <div className="grid grid-cols-[0.45fr_0.1fr_0.45fr] items-center px-5 py-4">
                    <FighterCard CornerColor="red" Country="Poland" Name="Andrzej Dzialowy" IsWinner={true} />
                    <p className="text-center text-small text-muted-foreground">VS</p>
                    <FighterCard CornerColor="blue" Country="Poland" Name="Andrzej Lepper" IsWinner={false} />
                </div>
                <div className="grid grid-cols-4 divide-x divide-border border-t border-border *:px-4 *:py-3">
                    <TitleWithBody Title="Zwycięzca" Body="O. Usyk" />
                    <TitleWithBody Title="Sposób" Body="Decyzja niejednogłośna" />
                    <TitleWithBody Title="Zakończenie" Body="Runda 12" />
                    <TitleWithBody Title="Średnia ocena" Body="4.8 / 5 · 264" />
                </div>
            </Card>
            <div className="flex gap-4 w-full">
                <Card className="w-2/5 bg-card p-6 flex flex-col gap-3">
                    <h2>Twoja ocena</h2>
                    <p className="text-small text-muted-foreground">Ocena od 1 do 5</p>
                    <div className="flex gap-x-4 text-muted-foreground">
                        <IoMdStar className="size-6" />
                        <IoMdStar className="size-6" />
                        <IoMdStar className="size-6" />
                        <IoMdStar className="size-6" />
                        <IoMdStar className="size-6" />
                    </div>
                    <p className="text-small text-destructive">Wybierz ocene od 1 do 5</p>
                    <p className="text-small text-muted-foreground">Komentarz (opcjonalnie)</p>
                    <textarea className="w-full h-22 rounded-control border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none focus:border-ring" placeholder="Co myslisz o tej walce?" />
                    <p className="text-hint text-muted-foreground">Maksymalnie 500 znakow</p>
                    <button className="w-full h-control rounded-control bg-primary font-medium text-primary-foreground">Dodaj ocene</button>
                </Card>
                <div className="w-3/5 flex flex-col gap-3">
                    <h2>Oceny uzytkownikow</h2>
                    <Card className="bg-card divide-y divide-border">
                        <UserReview Name="kornel_p" Date="22.10.2026" Rating={5} Comment="Lorem ipsum sit amet" IsMine={true} />
                        <UserReview Name="kornel_p" Date="22.10.2026" Rating={5} Comment="Lorem ipsum sit amet" IsMine={false} />
                        <UserReview Name="kornel_p" Date="22.10.2026" Rating={5} Comment="Lorem ipsum sit amet" IsMine={false} />
                        <UserReview Name="kornel_p" Date="22.10.2026" Rating={5} Comment="Lorem ipsum sit amet" IsMine={false} />
                    </Card>
                </div>

            </div>
        </div>
    )
}