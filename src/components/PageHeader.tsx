export default function PageHeader(props: {
    title: string;
    summary?: string;
    updated?: string;
    author?: string
}) {

    const { title, summary, updated, author } = props;

    return (
        <header className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
            {summary && <p className="text-[rgb(var(--muted))]">{summary}</p>}
            <p className="text-sm text-[rgb(var(--muted))]">
                {updated && <>Updated: <time dateTime={updated}>{updated}</time></>}
                {updated && author && ' · '}
                {author && <>Author: {author}</>}
            </p>
        </header>
    );
}