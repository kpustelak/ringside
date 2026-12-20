import {JSX} from "react";

interface optionList {
    id:string,
    name:string
}

interface SelectWithLabelProps {
    label: string,
    onSelect: (value: string) => void,
    values: optionList[]
}
export function SelectWithLabel({ label, onSelect, values }: SelectWithLabelProps){
    return(
        <div className="flex flex-col gap-2">
            <p className="text-meta font-medium text-muted-foreground">{label}</p>
            <select onChange={(e) => onSelect(e.target.value)} className="h-control w-full rounded-control border border-input bg-card px-4 text-base text-foreground outline-none focus:border-ring" required>
                {values.map((value, index) => (
                    <option key={index} value={value.id}>{value.name}</option>
                ))}
            </select >
        </div>
    )
}
