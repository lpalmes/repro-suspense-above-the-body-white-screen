import { Suspense, type ReactNode } from 'react';
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { marketingFlags, showPromoBanner } from '@/flags';
import { generatePermutations } from 'flags/next';

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Wine Collection",
    description: "Discover our premium collection of red wines",
};

interface CodeLayoutProps {
    children: ReactNode;
    params: Promise<{ code: string }>;
}

export async function generateStaticParams() {
    const codes = await generatePermutations(marketingFlags)
    return codes.map((code) => ({ code }));
}

export default async function Layout({ children, params }: CodeLayoutProps) {
    const { code } = await params;

    // Access the precomputed result
    const promoBanner = await showPromoBanner(code, marketingFlags);

    return (
        <html lang="en">
            <Suspense>
                <body
                    className={`${geistSans.variable} ${geistMono.variable} antialiased`}
                >
                    {promoBanner && (
                        <div className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 text-center">
                            <p className="text-sm font-medium">
                                🎉 Special Promotion! Get 20% off on all premium wines this week!
                            </p>
                        </div>
                    )}
                    {children}
                </body>
            </Suspense>
        </html>
    );
}

