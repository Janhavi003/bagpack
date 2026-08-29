const STEPS = [
  {
    num: '01',
    title: 'Create your list',
    description: 'Start from scratch or choose a template tailored to your trip.',
  },
  {
    num: '02',
    title: 'Pack your items',
    description: 'Check items off as you pack and watch your progress update instantly.',
  },
  {
    num: '03',
    title: 'Reuse it next time',
    description:
      'Duplicate the list, reset packed states, update trip details, and go.',
  },
];

export default function HowItWorks() {
  return (
    <section className="section section-soft" id="how-it-works">
      <div className="container">
        <span className="eyebrow">How it works</span>
        <h2>Three steps to smarter packing.</h2>
        <p className="section-lead">
          From first draft to your go-to checklist — Bagpack makes every trip
          easier than the last.
        </p>
        <div className="steps">
          {STEPS.map(({ num, title, description }) => (
            <article className="card step-card" key={num}>
              <span className="step-num">{num}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
