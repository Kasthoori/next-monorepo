import { Metadata } from "next";
import { defaultMetadata } from "@/lib/metadata";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({children}: {children: React.ReactNode}) {

    return (
        <html lang="EN" suppressHydrationWarning>
            <body>
                <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
                    <div className="min-h-dvh container py-10">
                        <nav>
                            <Link href="/" className="font-semibold text-lg no-underline">AEO Next Starter</Link>
                            &nbsp;&nbsp;&nbsp;<ThemeToggle />
                        </nav>
                        {children}
                        <footer className="mt-16 border-t pt-6 text-sm text-[rgb(var(--muted))]">
                            &copy; {new Date().getFullYear()} AEO Next Starter. All rights reserved.
                        </footer>
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );

}

