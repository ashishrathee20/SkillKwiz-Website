import Link from "next/link";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Resources" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="container-page grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 md:grid-cols-3">
        <div>
          <h2 className="mb-4 text-lg font-semibold">About Us</h2>
          <p className="mb-4 text-sm text-blue-100">
            SkillKwiz is at the forefront of transforming recruitment with innovative assessment solutions and
            best-in-class support.
          </p>
          <div className="text-sm">
            <a href="mailto:info@skillkwiz.com?subject=Contact%20SkillKwiz" className="hover:underline">
              Contact
            </a>
            <span className="mx-2" aria-hidden="true">
              |
            </span>
            <a href="mailto:info@skillkwiz.com?subject=Sales%20enquiry" className="hover:underline">
              Sales
            </a>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-blue-100 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold">Contact Info</h2>
          <address className="space-y-2 text-sm not-italic text-blue-100">
            <p>
              Address: 5th Block,
              <br />
              Jayanagar, Bangalore 560041
            </p>
            <p>
              Email:{" "}
              <a href="mailto:info@skillkwiz.com" className="text-white hover:underline">
                info@skillkwiz.com
              </a>
            </p>
            <p>
              Phone:{" "}
              <a href="tel:+919740377330" className="text-white hover:underline">
                +91-9740377330
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-blue-700">
        <p className="container-page py-4 text-center text-sm text-blue-100">
          Copyright © {new Date().getFullYear()} SkillKwiz. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
