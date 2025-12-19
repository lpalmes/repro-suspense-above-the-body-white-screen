import Image from "next/image";
import Link from "next/link";
import { getAllWines } from "@/lib/wines";
import { marketingFlags, showPromoBanner, showFeaturedSection } from "@/flags";
import { connection } from "next/server";

interface HomePageProps {
    params: Promise<{ code: string; paths: string[] }>;
    searchParams: Promise<{ page?: string }>;
}

const WINES_PER_PAGE = 8;

export default async function Home({ params, searchParams }: HomePageProps) {
    const { code, paths } = await params;
    const { page } = await searchParams;

    await connection();
    // Access the precomputed result by passing params.code and the group of flags
    const promoBanner = await showPromoBanner(code, marketingFlags);
    const featuredSection = await showFeaturedSection(code, marketingFlags);

    const allWines = await getAllWines();
    const currentPage = Number(page) || 1;
    const totalPages = Math.ceil(allWines.length / WINES_PER_PAGE);
    const startIndex = (currentPage - 1) * WINES_PER_PAGE;
    const endIndex = startIndex + WINES_PER_PAGE;
    const wines = allWines.slice(startIndex, endIndex);

    return (
        <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
            <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
                {promoBanner && (
                    <div className="mb-8 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
                        <h2 className="text-2xl font-bold mb-2">🎉 Special Promotion!</h2>
                        <p className="text-lg">Get 20% off on all premium wines this week!</p>
                    </div>
                )}

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-black dark:text-zinc-50 mb-2">
                        Red Wines
                    </h1>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        Discover our collection of premium red wines
                    </p>
                </div>

                <div>
                    PATHS: {JSON.stringify(paths)}
                </div>

                {featuredSection && (
                    <div className="mb-8 rounded-lg border-2 border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 p-6">
                        <h2 className="text-xl font-bold text-black dark:text-zinc-50 mb-2">
                            ⭐ Featured Collection
                        </h2>
                        <p className="text-zinc-700 dark:text-zinc-300">
                            Check out our handpicked selection of award-winning wines
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {wines.map((wine) => (
                        <Link
                            key={wine.id}
                            href={`/wines/${wine.id}`}
                            className="group relative overflow-hidden rounded-lg bg-white dark:bg-zinc-900 shadow-sm transition-all hover:shadow-lg dark:hover:shadow-zinc-800"
                        >
                            <div className="aspect-[3/4] relative overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                                <Image
                                    src={wine.image}
                                    alt={`${wine.winery} ${wine.wine}`}
                                    fill
                                    className="object-cover transition-transform group-hover:scale-105"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                                />
                            </div>
                            <div className="p-4">
                                <h2 className="font-semibold text-lg text-black dark:text-zinc-50 mb-1 line-clamp-1">
                                    {wine.wine}
                                </h2>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
                                    {wine.winery}
                                </p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                        <span className="text-yellow-500">★</span>
                                        <span className="text-sm font-medium text-black dark:text-zinc-50">
                                            {wine.rating.average}
                                        </span>
                                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                                            ({wine.rating.reviews})
                                        </span>
                                    </div>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400 text-right max-w-[120px] truncate">
                                        {wine.location}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-12 flex items-center justify-center gap-2">
                        {currentPage > 1 && (
                            <Link
                                href={`/?page=${currentPage - 1}`}
                                className="px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                            >
                                Previous
                            </Link>
                        )}

                        <div className="flex items-center gap-1">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                                (pageNum) => {
                                    if (
                                        pageNum === 1 ||
                                        pageNum === totalPages ||
                                        (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                                    ) {
                                        return (
                                            <Link
                                                key={pageNum}
                                                href={`/?page=${pageNum}`}
                                                className={`px-4 py-2 rounded-lg border transition-colors ${pageNum === currentPage
                                                    ? "bg-purple-600 text-white border-purple-600"
                                                    : "border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                                                    }`}
                                            >
                                                {pageNum}
                                            </Link>
                                        );
                                    } else if (
                                        pageNum === currentPage - 2 ||
                                        pageNum === currentPage + 2
                                    ) {
                                        return (
                                            <span
                                                key={pageNum}
                                                className="px-2 text-zinc-500 dark:text-zinc-400"
                                            >
                                                ...
                                            </span>
                                        );
                                    }
                                    return null;
                                }
                            )}
                        </div>

                        {currentPage < totalPages && (
                            <Link
                                href={`/?page=${currentPage + 1}`}
                                className="px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                            >
                                Next
                            </Link>
                        )}
                    </div>
                )}

                <div className="mt-4 text-center text-sm text-zinc-600 dark:text-zinc-400">
                    Showing {startIndex + 1}-{Math.min(endIndex, allWines.length)} of{" "}
                    {allWines.length} wines
                </div>
            </main>
        </div>
    );
}
