export default function HomePage() {
  return (
    <div className="text-center space-y-8">
      <section>
        <h1 className="text-4xl font-bold text-green-600">Welcome to Faisal Gym 💪</h1>
        <p className="mt-3 text-lg text-gray-700">
          Join our fitness community and achieve your health goals with professional training and personalized programs.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-green-500">Personal Training</h3>
          <p className="mt-2 text-gray-600">Customized workout plans and one-on-one coaching.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-green-500">Group Classes</h3>
          <p className="mt-2 text-gray-600">Yoga, Zumba, HIIT, and other group fitness sessions.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-green-500">Nutrition Plans</h3>
          <p className="mt-2 text-gray-600">Dietary guidance and meal plans to complement workouts.</p>
        </div>
      </section>
    </div>
  );
}
