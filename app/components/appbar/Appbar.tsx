import Image from "next/image";
import Link from "next/link";

export default function Aapbar() {
  return (
    <header className="w-full flex items-center justify-between py-4 px-6 bg-white shadow-sm">
      <div className="flex items-center gap-4">
        <Image
          src="./dashboard/logo.svg"
          alt="profile"
          // fill
          style={{ objectFit: "cover" }}
          sizes="40px"
          height={150}
          width={150}
        />
        {/* <h2 className="text-xl font-bold">LMS Dashboard</h2> */}
        {/* <span className="text-sm text-gray-500">Welcome back — USER</span> */}
      </div>

      <div className="flex items-center gap-4">
        <Link href="/dashboard">Home</Link>
        <Link href="/about">About</Link>
        <Link href="contact">Contact</Link>
        <button className="px-3 py-2 rounded-lg border">Notifications</button>
        <div className="w-10 h-10 rounded-full overflow-hidden relative">
          <Image
            src="dashboard/avtar.svg"
            alt="profile"
            // fill
            style={{ objectFit: "cover" }}
            sizes="40px"
            height={150}
            width={150}
          />
        </div>
      </div>
    </header>
  );
}
