export function InputWithLabel(){
    return (
        <div className="flex flex-col gap-2">
            <p className="text-meta font-medium text-muted-foreground">Szukaj zawodnika</p>
            <input className="h-control w-full rounded-control border border-input bg-card px-4 text-base text-foreground placeholder:text-muted-foreground outline-none focus:border-ring" placeholder="Wyniki zawodnika" required />
        </div>
    )
}
