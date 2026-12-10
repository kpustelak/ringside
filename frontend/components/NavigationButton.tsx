type NavigationButtonProps = {
    isActive: boolean;
    page: number;
};

export function NavigationButton({ isActive, page }: NavigationButtonProps) {
    const style = isActive ? "bg-foreground text-background" : "";
    return (
        <button
            type="button"
            aria-current={isActive ? "page" : undefined}
            className={`rounded-xl aspect-square px-4 flex justify-center items-center ${style}`}
        >
            {page}
        </button>
    );
}
