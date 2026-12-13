import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";

export default function ProductCard({
  name,
  description,
  price,
  inStock,
  isPopular,
}) {
  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between gap-2">
  <h3 className="text-lg font-bold text-brand-700">{name}</h3>

  {isPopular && (
    <span className="rounded-full bg-[#D8B4C2] px-3 py-1 text-xs font-semibold text-brand-900">
      เมนูยอดฮิต
    </span>
  )}
</div>
      <p className="mt-1 text-sm text-stone-600">{description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-bold text-[#B77991]">{price} บาท</span>
        {inStock ? (
          <Button>สั่งเลย</Button>
        ) : (
          <span className="text-sm text-stone-500">หมดชั่วคราว</span>
        )}
      </div>

      <LikeButton />
      <QuantityPicker />
    </div>
  );
}
