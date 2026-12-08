
export function InputWithLabel(){
    return (
        <div className="text-muted-foreground">
            <p>Szukaj zawodnika</p>
            <input className="border-border border rounded-xl focus:ring-ring p-2 w-full px-4" placeholder="Wyniki zawodnika" required />
        </div>
    )
}