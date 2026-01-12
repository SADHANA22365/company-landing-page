import Image from "next/image";

export default function ServicesPage() {
  const services = [
    {
      title: "Web Development",
      image: "/services/web.png",
      desc: "Scalable, responsive web applications built using modern frameworks.",
      features: [
        "Responsive UI",
        "SEO optimized",
        "High performance",
        "Secure architecture",
      ],
    },
    {
      title: "Mobile App Development",
      image: "/services/mobile.png",
      desc: "User-friendly mobile applications for Android and iOS platforms.",
      features: [
        "Android & iOS",
        "Modern UI/UX",
        "API integration",
        "Secure data handling",
      ],
    },
    {
      title: "Cloud Solutions",
      image: "/services/cloud.png",
      desc: "Reliable and scalable cloud infrastructure for growing businesses.",
      features: [
        "Cloud migration",
        "High availability",
        "Scalable architecture",
        "Cost optimization",
      ],
    },
  ];

  const whyChoose = [
    {
      title: "Experienced Engineers",
      desc: "Our engineers bring years of hands-on experience delivering production-ready solutions across diverse industries.",
    },
    {
      title: "Modern Tech Stack",
      desc: "We leverage cutting-edge technologies and frameworks to build secure, high-performance, and future-proof systems.",
    },
    {
      title: "Scalable Solutions",
      desc: "Every solution is architected to scale seamlessly as your business grows, without performance bottlenecks.",
    },
    {
      title: "Reliable Support",
      desc: "From deployment to maintenance, we provide continuous support to ensure smooth and uninterrupted operations.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto space-y-28 py-20 px-4 sm:px-6 lg:px-8">

      {/* ================= HEADER ================= */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold">
          Our <span className="text-blue-600">Services</span>
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          We provide end-to-end software solutions tailored to meet modern business needs.
        </p>
      </div>

      {/* ================= SERVICES ================= */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="bg-blue-50 border border-blue-100 rounded-3xl p-6
                       shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            <Image
              src={service.image}
              alt={service.title}
              width={400}
              height={250}
              className="rounded-xl mb-6 w-full h-auto"
            />

            <h3 className="text-xl font-semibold">
              {service.title}
            </h3>

            <p className="text-gray-600 mt-3">
              {service.desc}
            </p>

            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              {service.features.map((feature) => (
                <li key={feature}>✔ {feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ================= WHY OUR SERVICES ================= */}
      <section className="space-y-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center">
          Why Choose Our Services
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item) => (
            <div
              key={item.title}
              className="bg-blue-50 border border-blue-100 rounded-3xl p-6 text-center
                         shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-gray-600 mt-2">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

    </section>
  );
}
