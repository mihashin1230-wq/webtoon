"use client";

import { Webtoon } from "@/lib/types";
import WebtoonCard from "./WebtoonCard";
import { useState } from "react";

export default function WebtoonList({ initialWebtoons }: { initialWebtoons: Webtoon[] }) {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredWebtoons = initialWebtoons.filter(webtoon =>
        webtoon.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        webtoon.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        webtoon.genre.some(g => g.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="w-full">
            <div className="mb-8">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="제목, 작가, 장르로 검색하세요..."
                        className="w-full rounded-2xl border-none bg-white p-4 pl-12 shadow-sm ring-1 ring-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:bg-zinc-900 dark:ring-zinc-800 dark:focus:ring-zinc-50 dark:text-zinc-100"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <svg
                        className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {filteredWebtoons.slice(0, 50).map((webtoon, index) => (
                    <WebtoonCard key={`${webtoon.title}-${index}`} webtoon={webtoon} />
                ))}
            </div>

            {filteredWebtoons.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20">
                    <p className="text-lg text-zinc-500">검색 결과가 없습니다.</p>
                </div>
            )}
        </div>
    );
}
