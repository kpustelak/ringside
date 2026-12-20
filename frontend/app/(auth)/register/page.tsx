"use client"

import Image from "next/image";
import Logo from "@/public/img.png";
import {InputWithLabel} from "@/components/InputWithLabel";
import {useState} from "react";
import Link from "next/link";

export default function RegisterPage() {
    const [email, setEmail] = useState<string>();
    const [username, setUsername] = useState<string>();
    const [password, setPassword] = useState<string>()

    function emailChange(e: string) {
        setEmail(e)
    }
    function usernameChange(e: string) {
        setUsername(e)
    }
    function passwordChange(e: string) {
        setPassword(e)
    }

    return (
        <>
            <Image src={Logo} alt="Ringside" className="h-10 w-auto self-start" />

            <div className="flex flex-col gap-2">
                <h1 className="text-h1 lg:text-[40px]">Zarejestruj się</h1>
                <p className="text-base text-muted-foreground lg:text-lg">Oceniaj walki i komentuj.</p>
            </div>

            <form className="flex flex-col gap-5">
                <InputWithLabel inputValue={emailChange} label="Email" inputType="email" inputPlaceholder="Wprowadź email" />
                <InputWithLabel inputValue={usernameChange} label="Nazwa użytkownika" inputPlaceholder="Wprowadź nazwę użytkownika" />
                <InputWithLabel inputValue={passwordChange} label="Hasło" inputType="password" inputPlaceholder="Wprowadź hasło" />
                <button
                    type="submit"
                    className="mt-3 h-control w-full rounded-control bg-primary text-base font-medium text-primary-foreground hover:opacity-90"
                >
                    Zarejestruj się
                </button>
            </form>

            <p className="text-base text-muted-foreground">
                Masz już konto? <Link href="/login" className="font-medium text-foreground">Zaloguj się</Link>
            </p>
        </>
    )
}