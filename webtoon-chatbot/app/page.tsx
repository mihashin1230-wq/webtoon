import WebtoonList from "@/components/WebtoonList";
import Chatbot from "@/components/Chatbot";
import { getWebtoons } from "@/lib/webtoons";

export default function Home() {
  const webtoons = getWebtoons();

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-12 dark:bg-black sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            Webtoon Discover
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            당신의 취향에 맞는 최고의 웹툰을 찾아보세요.
          </p>
        </header>

        <main>
          <WebtoonList initialWebtoons={webtoons} />
        </main>

        <Chatbot />
      </div>
    </div>
  );
}
