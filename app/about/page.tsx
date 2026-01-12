import GrowthChart from "../components/GrowthChart";

export default function AboutPage() {
  return (
    <section className="max-w-7xl mx-auto space-y-28 py-20 px-4 sm:px-6 lg:px-8">

      {/* ================= COMPANY INTRO ================= */}
      <section className="space-y-6 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold">
          About <span className="text-blue-600">CloudNexa</span>
        </h1>
        <p className="max-w-3xl mx-auto text-gray-600">
          CloudNexa is a software solutions company focused on building
          scalable, secure, and high-performance digital products for
          startups and enterprises worldwide.
        </p>
      </section>

      {/* ================= FOUNDERS ================= */}
      <section className="space-y-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center">
          Leadership Team
        </h2>

        <div className="grid gap-8 sm:grid-cols-2">
          {[
            {
              name: "Arjun Mehta",
              role: "Founder & CEO",
              desc: "10+ years of experience in software architecture and product strategy.",
            },
            {
              name: "Neha Kulkarni",
              role: "Co-Founder & CTO",
              desc: "Expert in full-stack development and cloud infrastructure.",
            },
          ].map((person) => (
            <div
              key={person.name}
              className="flex gap-6 p-6 rounded-3xl bg-blue-50 border border-blue-100
                         shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="w-20 h-20 bg-blue-200 rounded-full flex items-center
                              justify-center text-xl font-bold text-blue-700 shrink-0">
                {person.name[0]}
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  {person.name}
                </h3>
                <p className="text-blue-600 text-sm">
                  {person.role}
                </p>
                <p className="mt-2 text-gray-600 text-sm">
                  {person.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="grid gap-10 md:grid-cols-2">
        <div className="p-8 rounded-3xl bg-blue-50 border border-blue-100
                        shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
          <h3 className="text-2xl font-bold mb-4">
            Our Mission
          </h3>
          <p className="text-gray-600">
            To empower businesses with reliable, scalable, and innovative
            software solutions that drive long-term growth.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-blue-50 border border-blue-100
                        shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
          <h3 className="text-2xl font-bold mb-4">
            Our Vision
          </h3>
          <p className="text-gray-600">
            To become a trusted global technology partner known for
            excellence, innovation, and customer success.
          </p>
        </div>
      </section>

      {/* ================= COMPANY JOURNEY ================= */}
      <section className="space-y-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center">
          Our Journey
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["2018", "Company Founded"],
            ["2020", "First 10 Clients"],
            ["2022", "Expanded Cloud Services"],
            ["2026", "150+ Projects Delivered"],
          ].map(([year, text]) => (
            <div
              key={year}
              className="text-center p-6 rounded-3xl bg-blue-50 border border-blue-100
                         shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <h4 className="text-2xl font-bold text-blue-600">
                {year}
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= GROWTH CHART ================= */}
      <div className="overflow-x-auto">
        <GrowthChart />
      </div>

    </section>
  );
}
