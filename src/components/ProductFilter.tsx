import type { Category, SkinType } from "../types";

export interface FilterState {
  categories: Category[];
  skinTypes: SkinType[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
}

const CATEGORY_OPTIONS: Category[] = ["Skincare", "Makeup", "Haircare"];
const SKIN_TYPE_OPTIONS: SkinType[] = ["Normal", "Dry", "Oily", "Combination", "Sensitive"];

interface ProductFilterProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClear: () => void;
  priceBounds: [number, number];
  className?: string;
}

export default function ProductFilter({ filters, onChange, onClear, priceBounds, className = "" }: ProductFilterProps) {
  const toggleCategory = (cat: Category) => {
    const next = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    onChange({ ...filters, categories: next });
  };

  const toggleSkinType = (type: SkinType) => {
    const next = filters.skinTypes.includes(type)
      ? filters.skinTypes.filter((t) => t !== type)
      : [...filters.skinTypes, type];
    onChange({ ...filters, skinTypes: next });
  };

  return (
    <div className={`flex flex-col gap-7 ${className}`}>
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-semibold text-ivory">Filters</h2>
        <button type="button" onClick={onClear} className="text-sm font-medium text-rosegold hover:underline">
          Clear all
        </button>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold uppercase tracking-wide text-ivory">Category</legend>
        <div className="flex flex-col gap-2.5">
          {CATEGORY_OPTIONS.map((cat) => (
            <label key={cat} className="flex cursor-pointer items-center gap-2.5 text-sm text-ivory/80">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() => toggleCategory(cat)}
                className="h-4 w-4 rounded border-beige-300 accent-rosegold text-rosegold focus:ring-rosegold"
              />
              {cat}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold uppercase tracking-wide text-ivory">Skin Type</legend>
        <div className="flex flex-col gap-2.5">
          {SKIN_TYPE_OPTIONS.map((type) => (
            <label key={type} className="flex cursor-pointer items-center gap-2.5 text-sm text-ivory/80">
              <input
                type="checkbox"
                checked={filters.skinTypes.includes(type)}
                onChange={() => toggleSkinType(type)}
                className="h-4 w-4 rounded border-beige-300 accent-rosegold text-rosegold focus:ring-rosegold"
              />
              {type} Skin
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold uppercase tracking-wide text-ivory">Price Range</legend>
        <div className="flex flex-col gap-3">
          <input
            type="range"
            min={priceBounds[0]}
            max={priceBounds[1]}
            step={100}
            value={filters.maxPrice}
            onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
            className="w-full accent-rosegold"
            aria-label="Maximum price"
          />
          <div className="flex justify-between text-sm text-ivory/80">
            <span>Rs. {priceBounds[0].toLocaleString("en-PK")}</span>
            <span className="font-semibold text-ivory">Up to Rs. {filters.maxPrice.toLocaleString("en-PK")}</span>
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold uppercase tracking-wide text-ivory">Rating</legend>
        <div className="flex flex-col gap-2.5">
          {[4, 3, 0].map((r) => (
            <label key={r} className="flex cursor-pointer items-center gap-2.5 text-sm text-ivory/80">
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === r}
                onChange={() => onChange({ ...filters, minRating: r })}
                className="h-4 w-4 border-beige-300 accent-rosegold text-rosegold focus:ring-rosegold"
              />
              {r === 0 ? "Any rating" : `${r} stars & up`}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
