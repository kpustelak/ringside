import Image from 'next/image'
import Logo from "../../public/img.png"
import BoxingFight from "../../public/image-2646203185.jpg"
import {InputWithLabel} from "@/app/components/InputWithLabel";

export function Login() {
    return (
        <div className="flex min-h-screen w-full">
            <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2">
                <div className="mx-auto flex w-full max-w-md flex-col gap-10">
                    <Image src={Logo} alt="Ringside" className="h-10 w-auto self-start" />

                    <div className="flex flex-col gap-2">
                        <h1 className="text-h1 lg:text-[40px]">Zaloguj się</h1>
                        <p className="text-base text-muted-foreground lg:text-lg">Oceniaj walki i komentuj.</p>
                    </div>

                    <form className="flex flex-col gap-5">
                        <InputWithLabel />
                        <InputWithLabel />
                        <button
                            type="submit"
                            className="mt-3 h-control w-full rounded-control bg-primary text-base font-medium text-primary-foreground hover:opacity-90"
                        >
                            Zaloguj się
                        </button>
                    </form>

                    <p className="text-base text-muted-foreground">
                        Nie masz konta? <span className="font-medium text-foreground">Zarejestruj się</span>
                    </p>
                </div>
            </div>

            <div className="relative hidden lg:block lg:w-1/2">
                <Image src={BoxingFight} alt="Walka bokserska" fill className="object-cover" />
            </div>
        </div>
    )
}
