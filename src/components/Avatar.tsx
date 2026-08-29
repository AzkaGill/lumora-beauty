const palette = ["#EAB8C2", "#D9C3A0", "#D3A9AF", "#B9C79A", "#E7D6BB"];

function hashCode(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

export default function Avatar({ initials, size = 44 }: { initials: string; size?: number }) {
  const bg = palette[hashCode(initials) % palette.length];
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-serif font-semibold text-ivory"
      style={{ width: size, height: size, backgroundColor: bg, fontSize: size * 0.38 }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
