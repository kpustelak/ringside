import {FighterProfile} from "@/components/FighterProfile";

const stats = [
    {title: "Zwycięzca", body: "O. Usyk"},
    {title: "Sposób", body: "Decyzja niejednogłośna"},
    {title: "Zakończenie", body: "Runda 12"},
    {title: "Średnia ocena", body: "4.8 / 5 · 264"},
];

const fights = [
    {id: 1, date: "18.05.2024", city: "Rijad", redFighter: "T. Fury", blueFighter: "O. Usyk", category: "Ciężka", result: "Usyk · SD", rating: 4.8, ratingCount: 264},
    {id: 2, date: "19.07.2025", city: "Londyn", redFighter: "O. Usyk", blueFighter: "D. Dubois", category: "Ciężka", result: "Usyk · KO 5", rating: 4.1, ratingCount: 158},
];

export default function FighterProfilePage() {
    return (
        <FighterProfile
            name="Kornel Pustelak"
            category="Kategoria ciężka"
            country="Polska"
            birthDate="17.01.1987"
            stats={stats}
            fights={fights}
        />
    )
}
