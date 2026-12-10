export function SelectWithLabel(){
    return(
        <div className="flex flex-col gap-2">
            <p className="text-meta font-medium text-muted-foreground">Szukaj zawodnika</p>
            <select className="h-control w-full rounded-control border border-input bg-card px-4 text-base text-foreground outline-none focus:border-ring" required>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
            </select >
        </div>
    )
}
