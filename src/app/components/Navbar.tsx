"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-riverblack">Riverweb</h1>
        <div className="flex space-x-6">
          {["/", "/about", "/contact"].map((path, i) => (
            <Link
              key={i}
              href={path}
              className={`hover:text-natureGreen ${
                pathname === path ? "text-natureGreen font-semibold" : "text-gray-700"
              } transition`}
            >
              {path === "/" ? "Home" : path.replace("/", "").replace(/^\w/, (c) => c.toUpperCase())}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
