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
        </main>
    );
}