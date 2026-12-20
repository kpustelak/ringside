"use client"

import {InputWithLabel} from "@/components/InputWithLabel";
import {SelectWithLabel} from "@/components/SelectWithLabel";
import {Table} from "@/components/Table";
import {NavigationButton} from "@/components/NavigationButton";
import {useState} from "react";

const categories = [
    {id: "", name: "Wszystkie"},
    {id: "1", name: "Ciężka"},
    {id: "2", name: "Średnia"},
];

const sortOptions = [
    {id: "desc", name: "Od najnowszych"},
    {id: "asc", name: "Od najstarszych"},
];

const fights = [
    {id: 1, date: "18.05.2024", city: "Rijad", redFighter: "T. Fury", blueFighter: "O. Usyk", category: "Ciężka", result: "Usyk · SD", rating: 4.8, ratingCount: 264},
    {id: 2, date: "19.07.2025", city: "Londyn", redFighter: "O. Usyk", blueFighter: "D. Dubois", category: "Ciężka", result: "Usyk · KO 5", rating: 4.1, ratingCount: 158},
];

export default function FightListPage() {
    const [searchPhrase, setSearchPhrase] = useState<string>();
    const [category, setCategory] = useState<string>();
    const [sort, setSort] = useState<string>();

    function searchValue(e : string) {
        setSearchPhrase(e)
    }
    function categoryValue(e : string) {
        setCategory(e)
    }
    function sortValue(e : string) {
        setSort(e)
    }
    return (
        <div className="mx-auto flex w-full flex-col gap-6 px-6 pt-10 pb-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-h1">Walki</h1>
                    <p className="mt-1.5 text-muted-foreground">Wyniki, karty walk i oceny społeczności.</p>
                </div>
                <p className="text-meta text-muted-foreground">128 walk</p>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-[2fr_1fr_1fr]">
                <InputWithLabel inputValue={searchValue} label="Wyszukaj" inputPlaceholder="Wyszukaj" inputType="text" />
                <SelectWithLabel onSelect={categoryValue} label="Kategoria" values={categories} />
                <SelectWithLabel onSelect={sortValue} label="Sortowanie" values={sortOptions} />
            </div>
            <Table fights={fights} />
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
