const STEPS = [
  { n: "1", title: "Send your request", text: "Fill the booking form on the tour page." },
  { n: "2", title: "We confirm on WhatsApp", text: "We reply on WhatsApp and agree the day with you." },
  { n: "3", title: "Pay a deposit", text: "You transfer part of the amount as a deposit, and the rest on the day." },
];

export default function BookingSteps() {
  return (
    <section className="space-y-6">
      <div className="text-center">
        <p className="font-bold tracking-widest text-gold">HOW BOOKING WORKS</p>
        <h2 className="text-3xl font-bold text-nile">Book in 3 easy steps</h2>
      </div>
      <div className="relative grid gap-4 md:grid-cols-3">
        <div className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-gold md:block" />
        {STEPS.map((step) => (
          <div key={step.n} className="relative rounded-3xl border border-white/40 bg-white/70 p-6 text-center shadow-lg backdrop-blur-md transition hover:-translate-y-1">
            <p className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold text-2xl font-bold text-nile shadow-lg">{step.n}</p>
            <h3 className="mt-4 text-xl font-bold text-nile">{step.title}</h3>
            <p className="mt-2 text-gray-600">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
