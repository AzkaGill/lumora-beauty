import PageHero from "../components/PageHero";

interface PolicyPageProps {
  title: string;
  content: { heading: string; text: string }[];
}

export default function PolicyPage({ title, content }: PolicyPageProps) {
  return (
    <div>
      <PageHero title={title} />
      <div className="container-px mx-auto max-w-3xl py-14">
        <div className="space-y-8">
          {content.map((c) => (
            <div key={c.heading}>
              <h2 className="font-serif text-xl font-semibold text-ivory">{c.heading}</h2>
              <p className="mt-2 leading-relaxed text-ivory/80">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
