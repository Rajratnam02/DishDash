import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="w-full bg-paper px-6 py-[19px] md:px-[56px]">
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between text-[17px] text-ink">
        <Link to="/" className="font-bold tracking-tight hover:opacity-70">
          DISHDASH
        </Link>
        <span className="hidden text-ink sm:inline">Patna, IN {time}</span>
        <div className="flex items-center gap-6">
          <Link to="/" className="hover:underline underline-offset-4 decoration-1">
            Explore
          </Link>
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-ink"
          />
        </div>
      </nav>
    </header>
  );
}
