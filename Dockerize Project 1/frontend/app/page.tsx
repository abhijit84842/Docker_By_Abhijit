import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="main-container">
      <h1 className="text-3xl text-center text-red-500 font-semibold my-5">
        Docker Project
      </h1>
      <div className="choose entry flex justify-center gap-10 my-10">
        <Link href={"/Pages/faculty"} className="p-2 rounded-md bg-blue-500 text-xl  font-semibold">Faculty</Link>
        <Link href={"/Pages/students"} className="p-2 rounded-md bg-red-400 text-xl font-semibold">Students</Link>
      </div>
    </div>
  );
}
