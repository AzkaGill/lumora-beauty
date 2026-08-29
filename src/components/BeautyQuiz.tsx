import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { products, type ProductWithArt } from "../data/products";
import ProductGrid from "./ProductGrid";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

type SkinTypeAnswer = "Normal" | "Dry" | "Oily" | "Combination" | "Sensitive" | "Not sure";
type ConcernAnswer = "Acne" | "Dryness" | "Dullness" | "Dark spots" | "Oiliness" | "Fine lines" | "Sensitivity";
type BudgetAnswer = "Under Rs. 1,500" | "Rs. 1,500-3,000" | "Above Rs. 3,000";
type ProductTypeAnswer = "Cleanser" | "Serum" | "Moisturizer" | "Sunscreen" | "Makeup" | "Haircare";

interface QuizAnswers {
  skinType?: SkinTypeAnswer;
  concern?: ConcernAnswer;
  budget?: BudgetAnswer;
  productType?: ProductTypeAnswer;
}

const STEPS = [
  {
    key: "skinType" as const,
    question: "What is your skin type?",
    options: ["Normal", "Dry", "Oily", "Combination", "Sensitive", "Not sure"] as SkinTypeAnswer[],
  },
  {
    key: "concern" as const,
    question: "What is your main skin concern?",
    options: ["Acne", "Dryness", "Dullness", "Dark spots", "Oiliness", "Fine lines", "Sensitivity"] as ConcernAnswer[],
  },
  {
    key: "budget" as const,
    question: "What is your preferred budget?",
    options: ["Under Rs. 1,500", "Rs. 1,500-3,000", "Above Rs. 3,000"] as BudgetAnswer[],
  },
  {
    key: "productType" as const,
    question: "What type of products are you looking for?",
    options: ["Cleanser", "Serum", "Moisturizer", "Sunscreen", "Makeup", "Haircare"] as ProductTypeAnswer[],
  },
];

function budgetToRange(budget?: BudgetAnswer): [number, number] {
  if (budget === "Under Rs. 1,500") return [0, 1500];
  if (budget === "Rs. 1,500-3,000") return [1500, 3000];
  if (budget === "Above Rs. 3,000") return [3000, Infinity];
  return [0, Infinity];
}

function recommend(answers: QuizAnswers): ProductWithArt[] {
  const [min, max] = budgetToRange(answers.budget);

  const scored = products.map((p) => {
    let score = 0;
    if (answers.skinType && answers.skinType !== "Not sure" && p.skinTypes.includes(answers.skinType)) score += 3;
    if (answers.concern && p.concerns.includes(answers.concern)) score += 3;
    if (answers.productType === "Makeup" && p.category === "Makeup") score += 3;
    if (answers.productType === "Haircare" && p.category === "Haircare") score += 3;
    if (
      answers.productType &&
      ["Cleanser", "Serum", "Moisturizer", "Sunscreen"].includes(answers.productType) &&
      p.subCategory === answers.productType
    )
      score += 4;
    if (p.price >= min && p.price <= max) score += 2;
    if (p.bestSeller) score += 1;
    return { product: p, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((s) => s.product);
}

export default function BeautyQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [showResults, setShowResults] = useState(false);
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const results = useMemo(() => recommend(answers), [answers]);
  const current = STEPS[step];
  const isLastStep = step === STEPS.length - 1;
  const currentAnswer = current ? answers[current.key] : undefined;

  const selectOption = (value: string) => {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.key]: value }));
  };

  const goNext = () => {
    if (!currentAnswer) return;
    if (isLastStep) {
      setShowResults(true);
    } else {
      setStep((s) => s + 1);
    }
  };

  const goBack = () => setStep((s) => Math.max(0, s - 1));

  const restart = () => {
    setAnswers({});
    setStep(0);
    setShowResults(false);
  };

  const addAllToCart = () => {
    results.forEach((p) => addToCart(p.id, 1));
    showToast("Recommended products added to cart", "success");
    navigate("/cart");
  };

  if (showResults) {
    return (
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-block rounded-full bg-blush-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-rosegold">
            Your Results
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-ivory sm:text-4xl">
            Products picked for your glow
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-ivory/55">
            These general beauty recommendations are based on your answers. This quiz is for guidance only
            and is not medical or dermatological advice — for persistent skin concerns, please consult a
            dermatologist.
          </p>
        </div>

        <div className="mt-10">
          <ProductGrid products={results} />
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={addAllToCart}
            className="w-full rounded-full bg-charcoal px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-rosegold sm:w-auto"
          >
            Add Recommended Products to Cart
          </button>
          <button
            type="button"
            onClick={restart}
            className="w-full rounded-full border border-beige-200 px-8 py-3.5 text-sm font-semibold text-ivory transition hover:bg-blush-50 sm:w-auto"
          >
            Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-xs font-medium text-ivory/55">
          <span>
            Question {step + 1} of {STEPS.length}
          </span>
          <span>{Math.round(((step + 1) / STEPS.length) * 100)}% complete</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-beige-100">
          <div
            className="h-full rounded-full bg-rosegold transition-all duration-500"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      <div key={step} className="animate-fadeInUp">
        <h2 className="text-center font-serif text-2xl font-bold text-ivory sm:text-3xl">
          {current.question}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {current.options.map((opt) => {
            const selected = currentAnswer === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => selectOption(opt)}
                aria-pressed={selected}
                className={`rounded-2xl border-2 px-5 py-4 text-left text-sm font-medium transition-all duration-200 ${
                  selected
                    ? "border-rosegold bg-blush-50 text-ivory shadow-soft"
                    : "border-beige-100 bg-surface text-ivory/80 hover:border-blush-200"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-between">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 0}
            className="rounded-full border border-beige-200 px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-blush-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={!currentAnswer}
            className="rounded-full bg-charcoal px-8 py-3 text-sm font-semibold text-white transition hover:bg-rosegold disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isLastStep ? "See My Results" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
