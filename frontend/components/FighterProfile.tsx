import {Card} from "@/components/Card";
import FightImage from "@/public/image-2646203185.jpg"
import Image from "next/image";
import {TitleWithBody} from "@/components/TitleWithBody";
import {Table} from "@/components/Table";
export function FighterProfile() {
    return (
        <div className="flex flex-col gap-4">
            <p className="text-small text-muted-foreground">← Wróć</p>
            <Card className="bg-card">
                <div className="flex items-center gap-5 p-5">
                    <Image src={FightImage} alt="Kornel Pustelak" className="size-24 shrink-0 rounded-full object-cover" />
                    <div>
                        <h1 className="text-title">Kornel Pustelak</h1>
                        <p className="mt-1 text-small text-muted-foreground">Kategoria ciężka · Polska · ur. 17.01.1987</p>
                    </div>
                </div>
                <div className="grid grid-cols-4 divide-x divide-border border-t border-border *:px-4 *:py-3">
                    <TitleWithBody Title="Zwycięzca" Body="O. Usyk" />
                    <TitleWithBody Title="Sposób" Body="Decyzja niejednogłośna" />
                    <TitleWithBody Title="Zakończenie" Body="Runda 12" />
                    <TitleWithBody Title="Średnia ocena" Body="4.8 / 5 · 264" />
                </div>
            </Card>
            <h2>Historia walk</h2>
            <Table />
        </div>
    )
}