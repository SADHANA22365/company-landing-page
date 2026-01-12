"use client";

import { useState } from "react";

const faqs = [
  { q: "What services does CloudNexa offer?", a: "We provide web development, mobile apps, and cloud solutions." },
  { q: "Do you work with startups?", a: "Yes, we work with startups, SMEs, and enterprises." },
  { q: "How long does a project take?", a: "Project timelines typically range from 4–12 weeks." },
  { q: "Do you provide post-launch support?", a: "Yes, we offer long-term maintenance and support." },
  { q: "What technologies do you use?", a: "Next.js, React, Node.js, AWS, and modern cloud tools." },
  { q: "Is my data secure?", a: "Yes, we follow industry-standard security practices." },
  { q: "Do you offer custom solutions?", a: "Every solution we build is tailored to client needs." },
  { q: "Can you scale existing applications?", a: "Yes, scaling and optimization is our core strength." },
  { q: "Do you provide cloud migration?", a: "Yes, we help migrate and optimize cloud infrastructure." },
  { q: "How can I get started?", a: "Contact us and we’ll schedule a consultation." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="space-y-10 px-4 sm:px-0">
      <h2 className="text-2xl sm:text-3xl font-bold text-center">
        Frequently Asked Questions
      </h2>

      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={faq.q}
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
            className={`
              cursor-pointer rounded-3xl p-5 sm:p-6
              bg-blue-50 border border-blue-100
              shadow-sm hover:shadow-xl hover:-translate-y-1
              transition-all duration-300
            `}
          >
            {/* Question Row */}
            <div className="flex justify-between items-center gap-4">
              <p className="font-semibold text-sm sm:text-base">
                {faq.q}
              </p>

              <span
                className={`
                  text-2xl font-bold text-blue-600
                  transition-transform duration-300
                  ${openIndex === index ? "rotate-180" : ""}
                `}
              >
                {openIndex === index ? "−" : "+"}
              </span>
            </div>

            {/* Answer */}
            {openIndex === index && (
              <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                {faq.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
