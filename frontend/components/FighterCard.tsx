import {Card} from "@/components/Card";

interface FighterCardProps {
    Name: string,
    Country:string,
    IsWinner: boolean,
    CornerColor: "red" | "blue",
}

export function FighterCard({Name, Country, IsWinner, CornerColor}: FighterCardProps) {
    return (
        <Card className="w-full h-full bg-background p-4">
            <div className="flex items-center gap-2">
                <span className={`inline-block size-2 rounded-full ${CornerColor == "red" ? "bg-corner-red" : "bg-corner-blue" } `} />
                <p className="text-small text-muted-foreground">{CornerColor == "red" ? 'Czerwony naroznik' : 'Niebieski naroznik' }</p>
                {IsWinner ? <p className="text-hint text-foreground border border-input rounded-full px-2 py-0.5">Zwyciezca</p> : null}
            </div>
            <h1 className="mt-2 text-title">{Name}</h1>
            <p className="mt-1 text-small text-muted-foreground">{Country}</p>
        </Card>
    )
}