export function Table() {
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
                    <tr className="border-b border-border last:border-b-0">
                        <td className="whitespace-nowrap p-4">
                            18.05.2024
                            <div className="text-small text-muted-foreground">Rijad</div>
                        </td>
                        <td className="p-4 font-medium">
                            <span className="mr-2 inline-block size-2 rounded-full bg-corner-red" />
                            T. Fury
                            <span className="mx-1.5 font-normal text-muted-foreground">vs</span>
                            <span className="mr-2 inline-block size-2 rounded-full bg-corner-blue" />
                            O. Usyk
                        </td>
                        <td className="p-4 text-muted-foreground">Ciężka</td>
                        <td className="whitespace-nowrap p-4">Usyk · SD</td>
                        <td className="whitespace-nowrap p-4">
                            4.8 <span className="text-small text-muted-foreground">/ 5 · 264</span>
                        </td>
                        <td className="p-4 text-right">
                            <a href="#" className="whitespace-nowrap text-muted-foreground hover:text-foreground">Szczegóły →</a>
                        </td>
                    </tr>
                    <tr className="border-b border-border last:border-b-0">
                        <td className="whitespace-nowrap p-4">
                            19.07.2025
                            <div className="text-small text-muted-foreground">Londyn</div>
                        </td>
                        <td className="p-4 font-medium">
                            <span className="mr-2 inline-block size-2 rounded-full bg-corner-red" />
                            O. Usyk
                            <span className="mx-1.5 font-normal text-muted-foreground">vs</span>
                            <span className="mr-2 inline-block size-2 rounded-full bg-corner-blue" />
                            D. Dubois
                        </td>
                        <td className="p-4 text-muted-foreground">Ciężka</td>
                        <td className="whitespace-nowrap p-4">Usyk · KO 5</td>
                        <td className="whitespace-nowrap p-4">
                            4.1 <span className="text-small text-muted-foreground">/ 5 · 158</span>
                        </td>
                        <td className="p-4 text-right">
                            <a href="#" className="whitespace-nowrap text-muted-foreground hover:text-foreground">Szczegóły →</a>
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>

            <ul className="flex flex-col gap-3 md:hidden">
                <li>
                    <a href="#" className="block rounded-card border border-border bg-card p-4">
                        <div className="flex justify-between gap-2 text-small text-muted-foreground">
                            <span>18.05.2024 · Rijad</span>
                            <span>Ciężka</span>
                        </div>
                        <div className="mt-2 font-medium">
                            <span className="mr-2 inline-block size-2 rounded-full bg-corner-red" />
                            T. Fury
                            <span className="mx-1.5 font-normal text-muted-foreground">vs</span>
                            <span className="mr-2 inline-block size-2 rounded-full bg-corner-blue" />
                            O. Usyk
                        </div>
                        <div className="mt-3 flex justify-between">
                            <span>Usyk · SD</span>
                            <span>4.8 <span className="text-small text-muted-foreground">/ 5 · 264</span></span>
                        </div>
                    </a>
                </li>
            </ul>
        </div>
    )
}