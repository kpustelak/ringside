
export function SelectWithLabel(){
    return(
        <div className="text-muted-foreground">
            <p>Szukaj zawodnika</p>
            <select className="border-border border rounded-xl focus:ring-ring p-2 w-full text-foreground px-4" required>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
            </select >
        </div>
    )
}