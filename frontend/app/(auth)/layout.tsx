import {ReactNode} from "react";
import Image from "next/image";
import Logo from "@/public/img.png";
import {InputWithLabel} from "@/components/InputWithLabel";
import BoxingFight from "@/public/image-2646203185.jpg";

export default function AuthLayout({children}: {children: ReactNode}) {
    return (
        <div className="flex min-h-screen w-full">
            <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2">
                <div className="mx-auto flex w-full max-w-md flex-col gap-10">
                    {children}
                </div>
            </div>

            <div className="relative hidden lg:block lg:w-1/2">
                <Image src={BoxingFight} alt="Walka bokserska" fill className="object-cover" />
            </div>
        </div>
    )
}