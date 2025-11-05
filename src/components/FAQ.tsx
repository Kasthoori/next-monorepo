export type QA = {question: string; answer: string};

export default function QA({items} : {items: QA[]}) {

    return (
        <section className="mt-8 space-y-4">
            <h2 className="text-2xl font-semibold">Frequently asked questions</h2>
            <ul className="space-y-3">
                {items.map(q => (
                    <li key={q.question}>
                        <h3 className="font-medium">{q.question}</h3>
                        <p className="text-[rgb(var(--fg))]/80">{q.answer}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}