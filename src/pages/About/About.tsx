import {
  Image,
  FileText,
  Zap,
  ShieldCheck,
  Sparkles,
  Target,
  Heart,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

interface Feature {
  title: string;
  description: string;
  icon: React.ElementType;
}

const features: Feature[] = [
  {
    title: "Image Processing",
    description:
      "Compress, resize, convert and optimize images while maintaining the best possible quality.",
    icon: Image,
  },
  {
    title: "PDF Management",
    description:
      "Manage your PDF documents with tools for compression, merging, splitting and conversion.",
    icon: FileText,
  },
  {
    title: "Fast Processing",
    description:
      "Get your files processed efficiently through simple and intuitive workflows.",
    icon: Zap,
  },
  {
    title: "Privacy First",
    description:
      "We believe your files deserve careful handling and transparent privacy practices.",
    icon: ShieldCheck,
  },
];

const values = [
  {
    title: "Simplicity",
    description: "Powerful tools should be easy for everyone to use.",
    icon: Target,
  },
  {
    title: "Innovation",
    description: "Continuously improving how people work with digital files.",
    icon: Sparkles,
  },
  {
    title: "User First",
    description: "Building around real user needs, not unnecessary complexity.",
    icon: Heart,
  },
];

function About() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 pb-10">

      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-secondary)] px-6 py-16 text-center md:px-12 md:py-24">

        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-[var(--primary)]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--primary-border)] bg-[var(--primary-soft)] px-4 py-2 text-xs font-semibold text-[var(--cyan)]">
            <Sparkles size={15} />
            ABOUT NEXPIX
          </span>

          <h1 className="mt-7 text-4xl font-bold tracking-tight text-[var(--text-primary)] md:text-6xl">
            Simplifying Your
            <span className="block text-[var(--cyan)]">
              Digital Workflow.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[var(--text-secondary)] md:text-lg">
            NexPix is an all-in-one digital workspace designed to make
            image and PDF processing easier, faster and more accessible.
          </p>

          <Link
            to="/dashboard"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Explore NexPix
            <ArrowRight size={17} />
          </Link>

        </div>
      </section>

      {/* Our Story */}
      <section className="grid items-center gap-10 md:grid-cols-2">

        <div>
          <span className="text-xs font-bold tracking-[0.2em] text-[var(--cyan)]">
            OUR STORY
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[var(--text-primary)]">
            Making File Management Simpler.
          </h2>

          <p className="mt-5 leading-8 text-[var(--text-secondary)]">
            Working with digital files shouldn't be complicated.
            Everyday tasks such as compressing images, converting
            formats or managing PDF documents often require multiple
            tools and unnecessary steps.
          </p>

          <p className="mt-4 leading-8 text-[var(--text-secondary)]">
            NexPix aims to bring these essential utilities together
            in one convenient workspace, helping users spend less
            time managing files and more time getting things done.
          </p>
        </div>

        <div className="relative flex min-h-72 items-center justify-center overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-secondary)] p-8">

          <div className="absolute size-52 rounded-full bg-[var(--primary)]/10 blur-3xl" />

          <div className="relative flex items-center gap-5">

            <div className="flex size-24 items-center justify-center rounded-3xl border border-[var(--primary-border)] bg-[var(--primary-soft)] text-[var(--cyan)]">
              <Image size={42} />
            </div>

            <div className="flex size-24 items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)]">
              <FileText size={42} />
            </div>

          </div>
        </div>

      </section>

      {/* Features */}
      <section>

        <div className="mb-8 text-center">
          <span className="text-xs font-bold tracking-[0.2em] text-[var(--cyan)]">
            WHAT WE OFFER
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[var(--text-primary)]">
            Everything in One Workspace
          </h2>

          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Essential file utilities designed around simplicity.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--primary-border)]"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--cyan)]">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* Values */}
      <section>

        <div className="mb-8 text-center">
          <span className="text-xs font-bold tracking-[0.2em] text-[var(--cyan)]">
            OUR PRINCIPLES
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[var(--text-primary)]">
            What Drives Us
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">

          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6 text-center"
              >
                <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--cyan)]">
                  <Icon size={23} />
                </div>

                <h3 className="mt-4 font-semibold text-[var(--text-primary)]">
                  {value.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  {value.description}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* Final CTA */}
      <section className="rounded-3xl border border-[var(--primary-border)] bg-[var(--primary-soft)] px-6 py-12 text-center">

        <h2 className="text-2xl font-bold text-[var(--text-primary)] md:text-3xl">
          Ready to Simplify Your Workflow?
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[var(--text-secondary)]">
          Explore the tools and make your everyday file management easier.
        </p>

        <Link
          to="/image"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Get Started
          <ArrowRight size={17} />
        </Link>

      </section>

    </div>
  );
}

export default About;
