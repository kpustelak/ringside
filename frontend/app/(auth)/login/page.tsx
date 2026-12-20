"use client"

import Image from "next/image";
import Logo from "@/public/img.png";
import {InputWithLabel} from "@/components/InputWithLabel";
import {use, useState} from "react";
import Link from "next/link";

export default function LoginPage() {
    const [email, setEmail] = useState<string>();
    const [password, setPassword] = useState<string>()

    function emailChange(e: string) {
        setEmail(e)
    }
    function passwordChange(e: string) {
        setPassword(e)
    }

    return (
        <>
            <Image src={Logo} alt="Ringside" className="h-10 w-auto self-start" />

            <div className="flex flex-col gap-2">
                <h1 className="text-h1 lg:text-[40px]">Zaloguj się</h1>
                <p className="text-base text-muted-foreground lg:text-lg">Oceniaj walki i komentuj.</p>
            </div>

            <form className="flex flex-col gap-5">
                <InputWithLabel inputValue={emailChange} label="Email" inputType="email" inputPlaceholder="Wprowadź email"  />
                <InputWithLabel inputValue={passwordChange} label="Password" inputType="password" inputPlaceholder="Wprowadź hasło" />
                <button
                    type="submit"
                    className="mt-3 h-control w-full rounded-control bg-primary text-base font-medium text-primary-foreground hover:opacity-90"
                >
                    Zaloguj się
                </button>
            </form>

            <p className="text-base text-muted-foreground">
                Nie masz konta? <Link href="/register" className="font-medium text-foreground">Zarejestruj się</Link>
            </p>
        </>
    )
}