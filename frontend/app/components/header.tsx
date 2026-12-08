import logo from "../../public/img.png"
import Image from "next/image"
export function Header(){
    return(
        <div className="py-5 border-b border-border">
            <nav className="flex justify-between items-center">
                <div className="flex space-x-2 text-body text-base items-center">
                    <Image src={logo} alt="logo" className="h-8 w-auto" />
                    <p>Walki</p>
                    <p>Zawodnicy</p>
                </div>
                <button className="text-secondary-foreground border border-input p-3 rounded-xl">
                    Zaloguj sie
                </button>
            </nav>
        </div>
    )
}