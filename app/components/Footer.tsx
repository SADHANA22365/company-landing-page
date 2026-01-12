import Link from "next/link";
import { Mail, Phone, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-16">
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 py-10
                   grid gap-8 sm:grid-cols-2 md:grid-cols-4"
      >
        {/* ================= COMPANY ================= */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-blue-600">
            CloudNexa
          </h3>
          <p className="text-sm text-gray-600">
            Building scalable, secure, and high-performance software
            solutions for modern businesses.
          </p>
        </div>

        {/* ================= QUICK LINKS ================= */}
        <div>
          <h4 className="font-semibold mb-3 text-sm">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-blue-600">
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-blue-600">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-600">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* ================= SERVICES ================= */}
        <div>
          <h4 className="font-semibold mb-3 text-sm">
            Services
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Web Development</li>
            <li>Mobile App Development</li>
            <li>Cloud Solutions</li>
            <li>Software Consulting</li>
          </ul>
        </div>

        {/* ================= CONTACT ================= */}
        <div>
          <h4 className="font-semibold mb-3 text-sm">
            Contact Us
          </h4>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <Mail size={16} />
              <span>contact@cloudnexa.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} />
              <span>+91 98765 43210</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ================= COPYRIGHT ================= */}
      <div className="border-t py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} CloudNexa. All rights reserved.
      </div>
    </footer>
  );
}
