import PageHeader from "@/components/PageHeader";

export const dynamic = 'force-dynamic';

export default function HomePage() {
    return (
        <main className="space-y-8">
            <PageHeader 
                title="Welcome to AEO Next Starter"
                summary="A starter template for building optimized Next.js applications with AEO"
                updated={new Date().toISOString().slice(0,10)}
                author="AEO Dev Team"
            />
            <section className="space-y-3">
                <h2 className="text-2xl font-semibold">Get Started</h2>
                <ul className="ml-5 list-disc space-y-1">
                    <li>Open with a <strong>1-2 sentence direct answer</strong>.</li>
                    <li>Use <strong>question-style headings</strong> (H2/H3).</li>
                    <li>Add <strong>matching JSON-LD</strong> (FAQ/QAPage/HowTo).</li>
                    <li>Prefer <strong>SSG/SSR</strong> so crawlers see HTML.</li>
                </ul>
            </section>

            <section className="grid gap-3 sm:grid-cols-2">
                <a className="block rounded-lg border p-4 no-underline" href="/aeo/what-is-aeo">
                <h3 className="font-semibold">What is AEO?</h3>
                <p className="text-sm text-[rgb(var(--muted))]">Short answer + FAQ + QAPage schema.</p>
                </a>
                <a className="block rounded-lg border p-4 no-underline" href="/how-to/optimise-for-aeo">
                <h3 className="font-semibold">How to optimise for AEO</h3>
                <p className="text-sm text-[rgb(var(--muted))]">Steps + HowTo schema.</p>
                </a>
            </section>
        </main>
    );
}