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
                <button className="h-control rounded-control border border-input px-5 text-base font-medium text-secondary-foreground">
                    Zaloguj sie
                </button>
            </nav>
        </div>
    )
}