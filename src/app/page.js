import Button from "@/components/Button";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-50 text-slate-800">
      {/* Navbar */}
      <nav className="sticky top-0 z-20 border-b border-brand-blue/20 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-900 text-sm font-bold text-white shadow-sm">
              BC
            </span>
            <span className="text-xl font-bold tracking-tight text-brand-navy">
              Brew Corner
            </span>
          </div>

          <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 sm:flex">
            <a href="#about" className="transition-colors hover:text-brand-indigo">
              คอนเซปต์ร้าน
            </a>
            <a href="#menu" className="transition-colors hover:text-brand-indigo">
              เมนูทั้งหมด
            </a>
            <a href="#contact" className="transition-colors hover:text-brand-indigo">
              ติดต่อ
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden border-b border-brand-100 bg-gradient-to-b from-brand-100/70 via-brand-50 to-brand-50">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-600/30 bg-white/80 px-4 py-1 text-xs font-semibold tracking-wider text-brand-navy uppercase shadow-sm">
            <span className="h-2 w-2 rounded-full bg-brand-600"></span>
            Blue Garage &amp; Specialty Cafe
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-brand-navy sm:text-6xl">
            เติมพลังเข้มทุกเช้า
            <span className="mt-2 block text-brand-600">
              สไตล์คาเฟ่ดีเซล &amp; คราฟต์ดริงก์
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Brew Corner คาเฟ่โทนสีน้ำเงินที่ได้แรงบันดาลใจจากความเท่ของเครื่องยนต์ดีเซล
            เสิร์ฟกาแฟคั่วเข้มถึงใจ ชาเขียวพรีเมียม และเมนูซิกเนเจอร์สุดสร้างสรรค์
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#menu">
              <Button>ดูเมนูเครื่องดื่ม</Button>
            </a>
            <a
              href="#about"
              className="rounded-full border border-brand-600 bg-white px-6 py-2 font-medium text-brand-600 transition-colors hover:bg-brand-100"
            >
              เกี่ยวกับร้าน
            </a>
          </div>
        </div>
      </header>

      {/* Highlights / จุดเด่นของร้าน */}
      <section id="about" className="mx-auto max-w-6xl px-4 pt-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold tracking-wider text-brand-600 uppercase">
              01 / Full Torque Roast
            </p>
            <h3 className="mt-1 text-lg font-bold text-brand-navy">
              เข้มข้นเต็มสปีด
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              คัดเมล็ดกาแฟคั่วเข้มและคั่วกลาง ให้บอดี้แน่น หอมชัดเหมือนเครื่องยนต์ฟิตพร้อมลุย
            </p>
          </div>

          <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold tracking-wider text-brand-600 uppercase">
              02 / Creative Blend
            </p>
            <h3 className="mt-1 text-lg font-bold text-brand-navy">
              เมนูจับคู่สุดสร้างสรรค์
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              ลองรสชาติแปลกใหม่อย่าง Matcha Red Syrup หรือ Coconut Espresso Cloud ที่ลงตัวเกินคาด
            </p>
          </div>

          <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold tracking-wider text-brand-600 uppercase">
              03 / Deep Blue Pit Stop
            </p>
            <h3 className="mt-1 text-lg font-bold text-brand-navy">
              จุดพักรถของคนรักกาแฟ
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              บรรยากาศโทนน้ำเงิน-เงิน สบายตา เหมาะทั้งแวะเติมคาเฟอีนและนั่งพักผ่อน
            </p>
          </div>
        </div>
      </section>

      {/* Menu */}
      <main id="menu" className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-brand-100 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-brand-600 uppercase">
              Our Menu
            </p>
            <h2 className="mt-1 text-2xl font-bold text-brand-navy sm:text-3xl">
              เมนูแนะนำทั้งหมด
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className="rounded-full bg-brand-900 px-3 py-1 text-white">
              ทั้งหมด ({products.length})
            </span>
            <span className="rounded-full bg-brand-100 px-3 py-1 text-brand-navy">
              Coffee
            </span>
            <span className="rounded-full bg-brand-100 px-3 py-1 text-brand-navy">
              Tea
            </span>
            <span className="rounded-full bg-brand-100 px-3 py-1 text-brand-navy">
              Soda
            </span>
            <span className="rounded-full bg-brand-100 px-3 py-1 text-brand-navy">
              Special
            </span>
          </div>
        </div>

        {/* Grid 1 / 2 / 3 คอลัมน์ตามขนาดจอ */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              category={product.category}
              inStock={product.inStock}
              isPopular={product.isPopular}
              isNew={product.isNew}
              tag={product.tag}
              sweetness={product.sweetness}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-brand-600/30 bg-brand-900 py-10 text-center text-sm text-brand-100"
      >
        <div className="mx-auto max-w-5xl px-4">
          <p className="text-base font-bold text-white">
            Brew Corner — Blue Garage &amp; Cafe
          </p>
          <p className="mt-1 text-xs text-brand-100/80">
            เปิดให้บริการทุกวัน 07:30 – 18:00 น. | เติมความสดชื่นได้ทุกวัน
          </p>
          <p className="mt-4 text-xs text-brand-100/70">
            © 2026 Brew Corner | นพวรรณ เต็มนิรันรัตน์
          </p>
        </div>
      </footer>
    </div>
  );
}