export interface Fight {
    id: number,
    date: string,
    city: string,
    redFighter: string,
    blueFighter: string,
    category: string,
    result: string,
    rating: number,
    ratingCount: number,
}

interface TableProps {
    fights: Fight[],
}

export function Table({ fights }: TableProps) {
    return (
        <div>
            <div className="hidden overflow-x-auto rounded-card border border-border md:block">
                <table className="w-full min-w-[760px]">
                    <thead>
                    <tr className="border-b border-border text-left text-small text-muted-foreground">
                        <th className="px-4 py-3 font-medium">Data</th>
                        <th className="px-4 py-3 font-medium">Walka</th>
                        <th className="px-4 py-3 font-medium">Kategoria</th>
                        <th className="px-4 py-3 font-medium">Wynik</th>
                        <th className="px-4 py-3 font-medium">Ocena</th>
                        <th className="px-4 py-3"></th>
                    </tr>
                    </thead>
                    <tbody>
                    {fights.map((fight) => (
                        <tr key={fight.id} className="border-b border-border last:border-b-0">
                            <td className="whitespace-nowrap p-4">
                                {fight.date}
                                <div className="text-small text-muted-foreground">{fight.city}</div>
                            </td>
                            <td className="p-4 font-medium">
                                <span className="mr-2 inline-block size-2 rounded-full bg-corner-red" />
                                {fight.redFighter}
                                <span className="mx-1.5 font-normal text-muted-foreground">vs</span>
                                <span className="mr-2 inline-block size-2 rounded-full bg-corner-blue" />
                                {fight.blueFighter}
                            </td>
                            <td className="p-4 text-muted-foreground">{fight.category}</td>
                            <td className="whitespace-nowrap p-4">{fight.result}</td>
                            <td className="whitespace-nowrap p-4">
                                {fight.rating} <span className="text-small text-muted-foreground">/ 5 · {fight.ratingCount}</span>
                            </td>
                            <td className="p-4 text-right">
                                <a href="#" className="whitespace-nowrap text-muted-foreground hover:text-foreground">Szczegóły →</a>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <ul className="flex flex-col gap-3 md:hidden">
                {fights.map((fight) => (
                    <li key={fight.id}>
                        <a href="#" className="block rounded-card border border-border bg-card p-4">
                            <div className="flex justify-between gap-2 text-small text-muted-foreground">
                                <span>{fight.date} · {fight.city}</span>
                                <span>{fight.category}</span>
                            </div>
                            <div className="mt-2 font-medium">
                                <span className="mr-2 inline-block size-2 rounded-full bg-corner-red" />
                                {fight.redFighter}
                                <span className="mx-1.5 font-normal text-muted-foreground">vs</span>
                                <span className="mr-2 inline-block size-2 rounded-full bg-corner-blue" />
                                {fight.blueFighter}
                            </div>
                            <div className="mt-3 flex justify-between">
                                <span>{fight.result}</span>
                                <span>{fight.rating} <span className="text-small text-muted-foreground">/ 5 · {fight.ratingCount}</span></span>
                            </div>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}