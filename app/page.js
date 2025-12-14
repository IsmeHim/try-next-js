import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-20 px-2 bg-white dark:bg-black sm:items-start">
         <h1 className="text-3xl font-bold mb-4">สวัสดี Next.js 👋</h1>
      <p>นี่คือหน้าแรกของฉัน</p>

      <Link href="/about" className="text-blue-500 underline mt-4 block">
        ไปหน้าเกี่ยวกับเรา →
      </Link>
      <Link href="/todo" className="text-blue-500 underline mt-2 block">
        Todo Page
      </Link>
      <Link href="/contact" className="text-blue-500 underline mt-2 block">
        ไปหน้าติดต่อเรา →
      </Link>
      </main>
    </div>
  );
}
