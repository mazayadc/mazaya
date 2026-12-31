"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import BookAppointmentModal from "@/components/BookAppointmentModal";
import type { ServiceLink, ServicePage } from "@/lib/servicePages";

function LinkedText({ text, link }: { text: string; link?: ServiceLink }) {
  if (!link) return <>{text}</>;
  const index = text.indexOf(link.phrase);
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <Link href={link.href} className="font-medium text-primary underline underline-offset-2">
        {link.phrase}
      </Link>
      {text.slice(index + link.phrase.length)}
    </>
  );
}

function BookButton({
  label,
  href,
  onBook,
  className,
  size,
}: {
  label: string;
  href?: string;
  onBook: () => void;
  className: string;
  size?: "lg";
}) {
  if (href) {
    return (
      <Button asChild size={size} className={className}>
        <Link href={href}>{label}</Link>
      </Button>
    );
  }
  return (
    <Button onClick={onBook} size={size} className={className}>
      {label}
    </Button>
  );
}

export default function ServicePageClient({ page }: { page: ServicePage }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [comfortOpen, setComfortOpen] = useState(0);
  const [faqOpen, setFaqOpen] = useState(-1);

  return (
    <article>
      <section className="bg-white">
        <div className="container grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{page.eyebrow}</p>
            <h1 className="font-heading text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">{page.subheading}</p>
            <BookButton
              label={page.heroButton}
              href={page.heroButtonHref}
              onBook={() => setIsModalOpen(true)}
              size="lg"
              className="mt-8 bg-primary font-semibold text-white hover:bg-primary/90"
            />
          </div>
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 sm:min-h-[360px]">
            <Image
              src={page.heroImage}
              alt={page.heroAlt}
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-gray-50">
        <div className="container max-w-3xl py-16 text-center md:py-20">
          <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">{page.introTitle}</h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-gray-600 sm:text-base">
            {page.intro.map((paragraph) => (
              <p key={paragraph.text}>
                <LinkedText text={paragraph.text} link={paragraph.link} />
              </p>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="tel:+97317777234">
              <Button variant="outline" className="border-gray-300 font-semibold text-primary">
                <Phone className="mr-2 h-4 w-4" />
                Call Us (+973 1777 7234)
              </Button>
            </a>
            <Button onClick={() => setIsModalOpen(true)} className="bg-primary font-semibold text-white hover:bg-primary/90">
              Book Online
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">{page.treatmentsTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">{page.treatmentsIntro}</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {page.treatments.map((item) => (
              <article key={item.id} id={item.id} className="flex flex-col rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary">
                  {item.number}
                </div>
                <h3 className="font-heading text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                  <LinkedText text={item.body} link={item.link} />
                </p>
                <button
                  type="button"
                  className="mt-5 inline-flex h-9 w-fit items-center rounded-md border border-gray-300 px-3 text-xs font-medium text-primary"
                >
                  Read more
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50">
        <div className="container grid items-center gap-10 py-16 md:py-20 lg:grid-cols-2">
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-gray-200 bg-white sm:min-h-[380px]">
            <Image
              src={page.comfortImage}
              alt={page.comfortAlt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">{page.comfortTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">{page.comfortIntro}</p>
            <div className="mt-6 border-t border-gray-200">
              {page.comfortItems.map((item, index) => {
                const isOpen = comfortOpen === index;
                return (
                  <div key={item.title} className="border-b border-gray-200">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-4 text-left"
                      aria-expanded={isOpen}
                      onClick={() => setComfortOpen(isOpen ? -1 : index)}
                    >
                      <span className="font-heading text-base font-bold text-gray-900">{item.title}</span>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && <p className="pb-4 text-sm leading-relaxed text-gray-600">{item.body}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container max-w-3xl py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 border-t border-gray-200">
            {page.faqs.map((faq, index) => {
              const isOpen = faqOpen === index;
              return (
                <div key={faq.question} className="border-b border-gray-200">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                    aria-expanded={isOpen}
                    onClick={() => setFaqOpen(isOpen ? -1 : index)}
                  >
                    <span className="text-sm font-semibold text-gray-900 sm:text-base">{faq.question}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && <p className="pb-4 text-sm leading-relaxed text-gray-600">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className="container max-w-3xl py-14 text-center">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">{page.ctaTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">{page.ctaBody}</p>
          <BookButton
            label={page.ctaButton}
            href={page.ctaButtonHref}
            onBook={() => setIsModalOpen(true)}
            size="lg"
            className="mt-6 bg-white font-semibold text-primary hover:bg-white/90"
          />
        </div>
      </section>

      <BookAppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </article>
  );
}
