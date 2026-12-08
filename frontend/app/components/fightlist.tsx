import {InputWithLabel} from "@/app/components/InputWithLabel";
import {SelectWithLabel} from "@/app/components/SelectWithLabel";
import {Table} from "@/app/components/Table";
import {NavigationButton} from "@/app/components/NavigationButton";

export function Fightlist() {
    return(
        <div className="mx-auto flex w-full flex-col gap-6 px-6 pt-10 pb-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-h1">Walki</h1>
                    <p className="mt-1.5 text-muted-foreground">Wyniki, karty walk i oceny społeczności.</p>
                </div>
                <p className="text-meta text-muted-foreground">128 walk</p>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-[2fr_1fr_1fr]">
                <InputWithLabel />
                <SelectWithLabel />
                <SelectWithLabel />
            </div>
            <Table />
            <div className="flex justify-between">
                <p className="mt-1.5 text-muted-foreground">1-6 z 128</p>
                <div className="flex gap-x-2">
                    <NavigationButton isActive={true} page={1} />
                    <NavigationButton isActive={false} page={2} />
                    <NavigationButton isActive={false} page={3} />
                    <NavigationButton isActive={false} page={4} />
                </div>
            </div>
        </div>
    )
}