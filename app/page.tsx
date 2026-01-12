import Link from "next/link";
import { Button } from "@/components/ui/button";
import FAQ from "./components/FAQ";

export default function HomePage() {
  return (
    <section className="max-w-7xl mx-auto space-y-28 px-4 sm:px-6 lg:px-8">

      {/* ================= HERO ================= */}
      <div className="grid gap-12 lg:grid-cols-2 items-center pt-20">
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Building Scalable{" "}
            <span className="text-blue-600">Software</span> Solutions
          </h1>
          <p className="mt-6 text-gray-600 max-w-xl">
            We design, develop, and deploy high-performance software for modern businesses.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link href="/contact">
              <Button className="bg-blue-600 hover:bg-blue-700">
                Get in Touch
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline">
                Our Services
              </Button>
            </Link>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-3xl p-10 text-center
                        shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
          <p className="text-sm text-gray-500">
            Trusted by startups & enterprises
          </p>
          <h2 className="text-4xl font-bold mt-4 text-blue-600">
            150+ Projects
          </h2>
        </div>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          ["10+", "Years Experience"],
          ["120+", "Clients Worldwide"],
          ["150+", "Projects Completed"],
          ["24/7", "Dedicated Support"],
        ].map(([value, label]) => (
          <div
            key={label}
            className="rounded-3xl p-6 text-center bg-blue-50 border border-blue-100
                       shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            <h3 className="text-4xl font-extrabold text-blue-600">
              {value}
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="space-y-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center">
          Why Choose CloudNexa
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Experienced Team",
              desc: "Our skilled engineers and designers have years of real-world experience delivering scalable and secure software solutions across industries.",
            },
            {
              title: "Modern Technologies",
              desc: "We leverage the latest frameworks, cloud platforms, and tools to build future-ready applications that grow with your business.",
            },
            {
              title: "Client-Centric Approach",
              desc: "We prioritize understanding your business goals and collaborate closely to deliver solutions tailored to your exact needs.",
            },
            {
              title: "On-Time Delivery",
              desc: "Our proven development and project management processes ensure timely delivery without compromising on quality.",
            },
          ].map((item) => (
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

      {/* ================= SERVICES PREVIEW ================= */}
      <section className="space-y-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center">
          Our Core Services
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Web Development",
              desc: "Responsive and scalable web applications.",
            },
            {
              title: "Mobile App Development",
              desc: "Android & iOS apps with intuitive UI.",
            },
            {
              title: "Cloud Solutions",
              desc: "Secure, scalable cloud infrastructure.",
            },
          ].map((service) => (
            <div
              key={service.title}
              className="bg-blue-50 border border-blue-100 rounded-3xl p-8
                         shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <h3 className="text-xl font-semibold">
                {service.title}
              </h3>
              <p className="text-gray-600 mt-3">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/services">
            <Button className="bg-blue-600 hover:bg-blue-700 mt-4">
              View All Services
            </Button>
          </Link>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="space-y-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center">
          What Customers Say About Us
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "Aarav Sharma",
              role: "Founder, FinTechX",
              text: "CloudNexa helped us scale our platform seamlessly and on time.",
            },
            {
              name: "Priya Nair",
              role: "CTO, HealthPlus",
              text: "Strong technical expertise and excellent communication.",
            },
            {
              name: "Rahul Verma",
              role: "Product Manager, SaaSify",
              text: "Reliable delivery and great post-launch support.",
            },
          ].map((item) => (
            <div
              key={item.name}
              className="bg-blue-50 border border-blue-100 rounded-3xl p-6
                         shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <p className="text-gray-600">“{item.text}”</p>
              <p className="mt-4 font-semibold">{item.name}</p>
              <p className="text-sm text-gray-500">{item.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <FAQ />
    </section>
  );
}
