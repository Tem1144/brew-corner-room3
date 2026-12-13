import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";

export default function ProductCard({
  name,
  description,
  price,
  category,
  inStock,
  isPopular,
  isNew,
  tag,
  sweetness,
}) {
  return (
    <div
      className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        inStock ? "border-brand-100" : "border-slate-200 opacity-80"
      }`}
    >
      <div>
        {/* แถวบน: ชื่อเมนู + ป้ายสถานะ */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold leading-snug text-brand-900">
            {name}
          </h3>

          <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
            {isPopular && (
              <span className="rounded-full bg-brand-900 px-2.5 py-0.5 text-xs font-semibold text-white">
                ยอดฮิต
              </span>
            )}
            {isNew && (
              <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                ใหม่
              </span>
            )}
          </div>
        </div>

        {/* ป้าย tag และความหวาน */}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          {category && (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium uppercase text-slate-600">
              {category}
            </span>
          )}
          {tag && (
            <span className="rounded-md border border-brand-600/20 bg-brand-50 px-2 py-0.5 font-medium text-brand-700">
              #{tag}
            </span>
          )}
          {sweetness && (
            <span className="text-slate-500">
              • หวาน: <strong className="font-semibold text-slate-700">{sweetness}</strong>
            </span>
          )}
        </div>

        {/* คำอธิบายเมนู */}
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {description}
        </p>
      </div>

      {/* ส่วนล่าง: ราคา + ปุ่มสั่งซื้อ + Like / Quantity */}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-extrabold text-brand-700">
            {price} บาท
          </span>

          {inStock ? (
            <Button>สั่งเลย</Button>
          ) : (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
              หมดชั่วคราว
            </span>
          )}
        </div>

        {inStock && (
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-3">
            <LikeButton />
            <QuantityPicker />
          </div>
        )}
      </div>
    </div>
  );
}