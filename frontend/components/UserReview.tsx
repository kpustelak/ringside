interface UserReview {
    Name: string,
    Date: string,
    Rating: number,
    Comment: string,
    IsMine: boolean
}
export function UserReview({ Name, Date, Rating, Comment, IsMine }: UserReview) {
    return (
        <div className="px-5 py-4">
            <div className="flex items-center justify-between">
                <p className="text-small text-muted-foreground">
                    <span className="text-meta font-medium text-foreground">{Name}</span> · {Date}
                </p>
                <p className="text-small text-muted-foreground">
                    <span className="text-meta font-semibold text-foreground">{Rating}</span> / 5
                </p>
            </div>
            <p className="mt-2 text-foreground">{Comment}</p>
            {IsMine ? <p className="pt-4 text-small text-destructive">Usun moja ocene</p> : null}
        </div>
    )
}
