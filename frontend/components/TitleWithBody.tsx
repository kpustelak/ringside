interface TitleWithBodyProps {
    Title: string,
    Body: string,
}

export function TitleWithBody({Title, Body}: TitleWithBodyProps) {
    return (
        <div className="flex flex-col gap-1">
            <p className="text-hint text-muted-foreground">{Title}</p>
            <p className="font-semibold text-foreground">{Body}</p>
        </div>
    )
}
