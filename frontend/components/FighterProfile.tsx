import {Card} from "@/components/Card";
import FightImage from "@/public/image-2646203185.jpg"
import Image from "next/image";
import {TitleWithBody} from "@/components/TitleWithBody";
import {Fight, Table} from "@/components/Table";

interface FighterStat {
    title: string,
    body: string,
}

interface FighterProfileProps {
    name: string,
    category: string,
    country: string,
    birthDate: string,
    stats: FighterStat[],
    fights: Fight[],
}

export function FighterProfile({ name, category, country, birthDate, stats, fights }: FighterProfileProps) {
    return (
        <div className="flex flex-col gap-4">
            <p className="text-small text-muted-foreground">← Wróć</p>
            <Card className="bg-card">
                <div className="flex items-center gap-5 p-5">
                    <Image src={FightImage} alt={name} className="size-24 shrink-0 rounded-full object-cover" />
                    <div>
                        <h1 className="text-title">{name}</h1>
                        <p className="mt-1 text-small text-muted-foreground">{category} · {country} · ur. {birthDate}</p>
                    </div>
                </div>
                <div className="grid grid-cols-4 divide-x divide-border border-t border-border *:px-4 *:py-3">
                    {stats.map((stat) => (
                        <TitleWithBody key={stat.title} Title={stat.title} Body={stat.body} />
                    ))}
                </div>
            </Card>
            <h2>Historia walk</h2>
            <Table fights={fights} />
        </div>
    )
}