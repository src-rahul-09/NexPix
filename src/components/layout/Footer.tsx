import { Link } from "react-router-dom";

import {
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const navigation = {
  product: [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Image Tools", path: "/image" },
    { name: "PDF Tools", path: "/pdf" },
    { name: "History", path: "/history" },
  ],

  company: [
    { name: "About Us", path: "/about" },
    { name: "Settings", path: "/settings" },
  ],
};

function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--bg-secondary)]">

      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Branding */}
          <div className="lg:col-span-2">

            <Link
              to="/dashboard"
              className="inline-flex items-center gap-3"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--cyan)]">
                <Sparkles size={22} />
              </div>

              <span className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                NEX<span className="text-[var(--cyan)]">PIX</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--text-secondary)]">
              Your all-in-one digital workspace for image
              optimization and PDF management. Simple tools,
              smarter workflows.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
                <a
                    href="https://github.com/YOUR_USERNAME"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="rounded-lg border border-[var(--border)] p-2.5 text-[var(--text-secondary)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                    <FaGithub size={20} />
                </a>

                <a
                    href="https://www.linkedin.com/in/YOUR_USERNAME"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="rounded-lg border border-[var(--border)] p-2.5 text-[var(--text-secondary)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                    <FaLinkedin size={20} />
                </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold text-[var(--text-primary)]">
              Product
            </h3>

            <ul className="mt-5 space-y-3">
              {navigation.product.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-[var(--text-secondary)] transition hover:text-[var(--cyan)]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-[var(--text-primary)]">
              Company
            </h3>

            <ul className="mt-5 space-y-3">
              {navigation.company.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-[var(--text-secondary)] transition hover:text-[var(--cyan)]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} NexPix. All rights reserved.
          </p>

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] transition hover:text-[var(--cyan)]"
          >
            Back to Dashboard
            <ArrowUpRight size={14} />
          </Link>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
