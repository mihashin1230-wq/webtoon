"use client";

import Image from "next/image";
import { Webtoon } from "@/lib/types";

export default function WebtoonCard({ webtoon }: { webtoon: Webtoon }) {
    return (
        <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-md hover:-translate-y-1 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
            <div className="relative aspect-[3/4] overflow-hidden">
                <img
                    src={webtoon.thumbnail}
                    alt={webtoon.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100 flex items-end p-4">
                    <span className="text-white text-xs font-semibold px-2 py-1 bg-zinc-800/80 rounded backdrop-blur-sm">
                        {webtoon.ageRating}
                    </span>
                </div>
            </div>
            <div className="flex flex-1 flex-col p-4">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 line-clamp-1">
                    {webtoon.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-1">
                    {webtoon.author}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                    {webtoon.genre?.slice(1, 4).map((g, i) => (
                        <span
                            key={i}
                            className="inline-flex items-center rounded-md bg-zinc-50 px-2 py-0.5 text-[10px] font-medium text-zinc-600 ring-1 ring-inset ring-zinc-500/10 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-400/20"
                        >
                            {g.replace('#', '')}
                        </span>
                    ))}
                </div>
                <a
                    href={webtoon.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                    보러가기
                </a>
            </div>
        </div>
    );
}
