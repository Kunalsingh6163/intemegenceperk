// import Image from "next/image";

export default function Sidebar() {
  return (
    <aside className="w-64 hidden md:flex flex-col gap-6 p-6 bg-white shadow-sm h-[calc(100vh-64px)]">
      <div>
        <div className="text-sm text-gray-500">Your Learning</div>
      </div>

      <nav className="flex-1">
        <ul className="flex flex-col gap-2 text-sm">
          <li className="py-2 px-3 rounded-lg hover:bg-gray-100">Dashboard</li>
          <li className="py-2 px-3 rounded-lg hover:bg-gray-100">
            All Courses
          </li>
          <li className="py-2 px-3 rounded-lg hover:bg-gray-100">Wishlist</li>
          <li className="py-2 px-3 rounded-lg hover:bg-gray-100">
            Certificates
          </li>
          <li className="py-2 px-3 rounded-lg hover:bg-gray-100">Settings</li>
        </ul>
      </nav>

      <div className="mt-auto text-sm text-gray-600">
        <div className="font-medium">Subscription</div>
        <div className="text-xs mt-1">Free plan — Upgrade for certificates</div>
        <button className="mt-3 px-3 py-2 rounded-lg bg-blue-600 text-white text-sm">
          Upgrade
        </button>
      </div>
    </aside>
  );
}
