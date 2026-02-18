import Image from "next/image";
import Hai   from "./Hai"
import Link from "next/link";
export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <p className="">sggggggg</p>
       <Link href="/contact" className="text-blue-500 hover:underline">contact</Link>
      <Hai />
    </div>
  );
}
