const FORMATS = [
  { name: "Home", body: "Gather around a living-room table with neighbors and friends." },
  { name: "Coffee Shop", body: "Meet in a public place—just like the first Frisco group at The Star." },
  { name: "Young Adults", body: "A simple hour for students and young professionals following Jesus." },
  { name: "Men's / Women's", body: "Same format, with a group shaped for the people you hope to serve." },
  { name: "Couples", body: "Read Scripture together and grow as partners in faith." },
  { name: "Campus & Workplace", body: "Start a lunch-hour or after-class Bible reading circle where you already are." },
];

export function FormatSection({ cityName }: { cityName?: string }) {
  return (
    <section className="mt-16">
      <h2 className="text-3xl font-semibold tracking-tight text-[#142033]">Common ways groups meet{cityName ? ` in ${cityName}` : ""}</h2>
      <p className="mt-3 max-w-2xl text-base leading-7 text-[#52627a]">
        The format stays the same wherever you gather: Read a chapter, Talk through simple questions, Pray together.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FORMATS.map((format) => (
          <li key={format.name} className="rounded-[24px] border border-[#e6ebf2] bg-[#f8fafc] p-5">
            <p className="text-sm font-semibold tracking-[0.14em] text-[#1976F3]">{format.name.toUpperCase()}</p>
            <p className="mt-2 text-base leading-relaxed text-[#334155]">{format.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
