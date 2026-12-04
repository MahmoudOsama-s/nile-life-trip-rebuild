export default function WhyUs() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-nile">Why Nile Life Trip?</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow">
          <h3 className="font-bold text-nile">Local guide</h3>
          <p className="text-gray-600">
            You explore Egypt with a local guide who knows every story.
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow">
          <h3 className="font-bold text-nile">WhatsApp confirmation</h3>
          <p className="text-gray-600">
            We confirm your booking on WhatsApp, step by step.
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow">
          <h3 className="font-bold text-nile">Pay a deposit only</h3>
          <p className="text-gray-600">
            You pay part of the amount as a deposit, and the rest on the day.
          </p>
        </div>
      </div>
    </section>
  );
}
