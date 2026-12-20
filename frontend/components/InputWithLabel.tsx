import {JSX} from "react";

interface InputWithLabelProps {
    label: string,
    inputPlaceholder?: string,
    inputValue: (e : string) => void,
    inputType?: "text" | "password" | "email"
}
export function InputWithLabel({ label, inputPlaceholder, inputValue, inputType }: InputWithLabelProps) {
    return (
        <div className="flex flex-col gap-2">
            <p className="text-meta font-medium text-muted-foreground">{label}</p>
            <input
                className="h-control w-full rounded-control border border-input bg-card px-4 text-base
                    text-foreground placeholder:text-muted-foreground outline-none focus:border-ring"
                placeholder={inputPlaceholder ?? "Wpisz dane"}
                onChange={(e) => {inputValue(e.target.value)}}
                required
                type={inputType ?? "text"}
            />
        </div>
    )
}
