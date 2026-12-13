export default function Navbar({ shopName }) {
  return (
    <nav className="flex items-center justify-between bg-brand-navy px-10 py-4 text-brand-cream">
      <span className="text-xl font-bold">{shopName}</span>
      <span className="text-sm">เมนู · เกี่ยวกับเรา</span>
    </nav>
  );
}
