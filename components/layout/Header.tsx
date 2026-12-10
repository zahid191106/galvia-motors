import TopBar from "./TopBar";
import Navbar from "./Navbar";

export default function Header({
  solid = false,
  sticky = false,
}: {
  solid?: boolean;
  sticky?: boolean;
}) {
  return (
    <header className="relative w-full z-50 gap-5">
      <TopBar />
      <Navbar solid={solid} sticky={sticky} />
    </header>
  );
}