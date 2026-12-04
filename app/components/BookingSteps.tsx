export default function BookingSteps() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-nile">How booking works</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border-t-4 border-gold bg-white p-6 shadow">
          <p className="text-2xl font-bold text-gold">1</p>
          <h3 className="font-bold text-nile">Send your request</h3>
          <p className="text-gray-600">
            Fill the booking form on the tour page.
          </p>
        </div>
        <div className="rounded-2xl border-t-4 border-gold bg-white p-6 shadow">
          <p className="text-2xl font-bold text-gold">2</p>
          <h3 className="font-bold text-nile">We confirm on WhatsApp</h3>
          <p className="text-gray-600">
            We reply on WhatsApp and agree the day with you.
          </p>
        </div>
        <div className="rounded-2xl border-t-4 border-gold bg-white p-6 shadow">
          <p className="text-2xl font-bold text-gold">3</p>
          <h3 className="font-bold text-nile">Pay a deposit</h3>
          <p className="text-gray-600">
            You transfer part of the amount as a deposit, and the rest on the day.
          </p>
        </div>
      </div>
    </section>
  );
}