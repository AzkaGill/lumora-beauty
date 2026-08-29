import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ProductPhoto from "../components/ProductPhoto";
import { photoForShape } from "../data/productImages";
import Avatar from "../components/Avatar";

const values = [
  { title: "Our Mission", text: "To make honest, effective skincare and beauty accessible to every woman in Pakistan, without compromise." },
  { title: "Our Vision", text: "A future where confidence starts with feeling good in your own skin, every single day." },
  { title: "Our Promise", text: "Every formula is dermatologically tested, cruelty-free, and made with skin-loving ingredients you can trust." },
];

const team = [
  { name: "Mahnoor Aslam", role: "Founder & Creative Director", initials: "MA" },
  { name: "Zara Hussain", role: "Head of Product Development", initials: "ZH" },
  { name: "Bilal Ahmed", role: "Head of Operations", initials: "BA" },
];

export default function About() {
  return (
    <div>
      <PageHero eyebrow="Our Story" title="About LUMORA Beauty" />

      <section className="container-px mx-auto max-w-5xl py-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-soft">
            <ProductPhoto src={photoForShape("jar")} alt="LUMORA Beauty skincare products" shape="jar" tone="blush" className="rounded-3xl" />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold text-ivory">Simple, Honest, Enjoyable</h2>
            <p className="mt-4 leading-relaxed text-ivory/80">
              At LUMORA Beauty, we believe skincare should be simple, honest, and enjoyable. Our products are
              created to help you feel confident in your natural skin every day.
            </p>
            <p className="mt-4 leading-relaxed text-ivory/80">
              Founded in Lahore, LUMORA was born from a simple frustration: too many beauty products promised
              the world and delivered confusion. So we set out to build a brand rooted in clarity — clean
              formulas, honest pricing, and skincare that actually works for Pakistani skin and climate.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="container-px mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-blush-50 p-7 text-center">
                <h3 className="font-serif text-xl font-semibold text-ivory">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-5xl py-16">
        <h2 className="text-center font-serif text-3xl font-bold text-ivory">Why Customers Choose Us</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {[
            "100% cruelty-free, never tested on animals",
            "Dermatologically tested, gentle formulations",
            "Transparent ingredient lists on every product",
            "Nationwide delivery with Cash on Delivery",
            "Real results backed by thousands of happy customers",
            "Responsive, friendly customer support",
          ].map((point) => (
            <div key={point} className="flex items-start gap-3 rounded-xl bg-beige-50 p-4">
              <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-rosegold" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z" clipRule="evenodd" />
              </svg>
              <p className="text-sm text-ivory/80">{point}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-beige-50 py-16">
        <div className="container-px mx-auto max-w-5xl text-center">
          <h2 className="font-serif text-3xl font-bold text-ivory">Meet the Team</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col items-center">
                <Avatar initials={member.initials} size={88} />
                <p className="mt-4 font-serif text-lg font-semibold text-ivory">{member.name}</p>
                <p className="text-sm text-ivory/55">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-3xl py-16 text-center">
        <h2 className="font-serif text-2xl font-bold text-ivory sm:text-3xl">Ready to find your glow?</h2>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-charcoal px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-rosegold">
          Shop Now
        </Link>
      </section>
    </div>
  );
}
