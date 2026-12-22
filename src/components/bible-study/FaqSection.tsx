export function FaqSection({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <section className="mt-16">
      <h2 className="text-3xl font-semibold tracking-tight text-[#142033]">Frequently asked questions</h2>
      <div className="mt-6 space-y-3">
        {faqs.map((faq) => (
          <details key={faq.question} className="rounded-[24px] border border-[#e6ebf2] bg-[#f8fafc] px-5 py-4">
            <summary className="cursor-pointer list-none text-base font-semibold text-[#142033]">{faq.question}</summary>
            <p className="mt-3 text-sm leading-relaxed text-[#52627a]">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
