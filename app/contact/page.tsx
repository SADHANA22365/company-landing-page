"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  function validate() {
    const newErrors = { name: "", email: "", message: "" };
    let valid = true;

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }

    if (!form.email.includes("@")) {
      newErrors.email = "Enter a valid email";
      valid = false;
    }

    if (!form.message.trim()) {
      newErrors.message = "Message is required";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    alert("Message submitted successfully!");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section className="max-w-4xl mx-auto py-20 px-4 sm:px-6 lg:px-8 space-y-12">

      {/* ================= HEADER ================= */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold">
          Get in <span className="text-blue-600">Touch</span>
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          We'd love to hear from you. Fill out the form and we’ll get back to you.
        </p>
      </div>

      {/* ================= FORM ================= */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-blue-50 border border-blue-100 p-6 sm:p-8 rounded-3xl
                   shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
      >
        {/* Name */}
        <div>
          <label className="text-sm font-medium">
            Name
          </label>
          <input
            className="w-full mt-2 p-3 rounded-xl border border-gray-300
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="text-sm font-medium">
            Email
          </label>
          <input
            type="email"
            className="w-full mt-2 p-3 rounded-xl border border-gray-300
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label className="text-sm font-medium">
            Message
          </label>
          <textarea
            rows={4}
            className="w-full mt-2 p-3 rounded-xl border border-gray-300
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">
              {errors.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 w-full"
        >
          Send Message
        </Button>
      </form>
    </section>
  );
}
