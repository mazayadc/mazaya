"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import BookAppointmentModal from "@/components/BookAppointmentModal";

const treatments = [
  {
    id: "diagnosis",
    number: "01",
    title: "Diagnosis and Treatment of Misaligned Teeth and Jaw",
    body: "We assess your teeth, bite and jaw to understand what is causing the misalignment, then explain the treatment options that suit you. Crowding, gaps, overbites and underbites are all common reasons to ask for an assessment.",
  },
  {
    id: "braces",
    number: "02",
    title: "Traditional Metal Braces, Ceramic Braces, and Lingual Braces",
    body: "Metal braces are the most familiar option. Ceramic braces use tooth-coloured brackets that blend in more, and lingual braces are placed behind the teeth. We'll help you choose the option that fits your needs and lifestyle.",
  },
  {
    id: "aligners",
    number: "03",
    title: "Clear Aligners (e.g., Invisalign)",
    body: "Clear aligners are removable, nearly invisible trays that gradually move teeth into place without wires or brackets. They suit many, but not all, cases, so we'll tell you honestly whether they are right for you.",
  },
  {
    id: "retainers",
    number: "04",
    title: "Retainers (Fixed and Removable)",
    body: "Teeth can drift after treatment, and retainers help keep them in their new position. Both fixed and removable options are available, and we'll explain how to look after yours.",
  },
  {
    id: "space-maintainers",
    number: "05",
    title: "Space Maintainers for Children",
    body: "When a baby tooth is lost early, a space maintainer helps hold the gap open so the adult tooth can come through properly. It is a small appliance that can prevent bigger problems later.",
  },
  {
    id: "jaw-growth",
    number: "06",
    title: "Jaw Growth Modification (Children and Teens)",
    body: "For growing children and teens, treatment can help guide jaw development and may make later orthodontic care simpler. Timing matters here, which is why an early check is worthwhile.",
  },
  {
    id: "surgical",
    number: "07",
    title: "Surgical Orthodontics for Severe Misalignment",
    body: "For severe jaw and bite problems, orthodontic treatment may be combined with surgery. We'll explain every step before you decide.",
  },
];

const comfortItems = [
  {
    title: "Time to Ask. Time to Understand",
    body: "Appointments don't need to feel rushed. We'll listen, explain what we've found and give you time to ask questions before moving ahead.",
  },
  {
    title: "Settle In and Switch Off",
    body: "Get comfortable, pick something to watch and let your mind wander while we work. If you feel anxious, tell us at the start and we'll go at a pace that suits you.",
  },
  {
    title: "A Clearer Look at Your Smile",
    body: "As a fully digital practice, we use digital tools to examine your teeth and plan your care. Then we walk you through what we see, so the plan makes sense to you before treatment begins.",
  },
  {
    title: "Open 7 Days",
    body: "Treatment is easier to stick with when appointments fit around school, work and family. We are open Monday to Thursday and Saturday to Sunday from 9:00 AM to 11:00 PM, and on Fridays from 1:00 PM to 9:00 PM.",
  },
  {
    title: "Orthodontics for the Whole Family",
    body: "Children, teens and adults can all be seen at Mazaya, so a family can plan appointments in one place. Healthy gums and teeth matter during orthodontic treatment, and our other departments, including children's dentistry and gum care, are here if you need them.",
  },
];

const faqs = [
  {
    question: "How long does orthodontic treatment take?",
    answer:
      "Many treatments take roughly 12 to 24 months, though some are shorter and some longer. The timeline depends on how complex your case is, your age and how closely you follow instructions, such as wearing aligners as advised and keeping appointments. After assessing your teeth, we'll give you a realistic estimate. Retainer wear continues after the active stage.",
  },
  {
    question: "What is the difference between braces and clear aligners?",
    answer:
      "Braces are brackets fixed to your teeth and joined by a wire, so they work all the time and can't be taken out. Clear aligners are removable, nearly invisible trays that you change in stages. You take them out to eat and clean your teeth, and most plans ask for around 20 to 22 hours of wear a day. Aligners suit many cases but not all, so the right choice depends on your bite, your goals and your lifestyle.",
  },
  {
    question: "Am I too old for braces or aligners?",
    answer:
      "No. There is no upper age limit for orthodontic treatment, as long as your teeth and gums are healthy. We check your gum health first, and adults often choose discreet options such as ceramic braces, lingual braces or clear aligners.",
  },
  {
    question: "Does orthodontic treatment hurt?",
    answer:
      "It is usually discomfort rather than sharp pain. Teeth can feel sore for a few days after braces are fitted, adjusted or a new set of aligners starts. Softer foods help, and over-the-counter pain relief can be used if it is suitable for you, following the label. If a wire or bracket irritates your mouth, or pain is severe or doesn't settle, contact us.",
  },
  {
    question: "What age should children see an orthodontist?",
    answer:
      "Many dental guidelines suggest a first orthodontic check at around age 7, but there is no strict rule. A visit at that age doesn't mean treatment starts; it lets us watch jaw growth and spot crowding early. See us sooner if you notice early or late loss of baby teeth, crowded teeth, a jaw that shifts, mouth breathing or long-term thumb-sucking. Early care can include space maintainers or jaw growth guidance.",
    links: true,
  },
  {
    question: "How much does orthodontic treatment cost?",
    answer:
      "The cost depends on the type of treatment, how complex your case is and how long it takes, so we can only give an accurate figure after assessing you. Mazaya offers in-house payment plans, so ask our team at your consultation whether one suits your treatment.",
  },
  {
    question: "Do I need to wear a retainer after treatment?",
    answer:
      "Yes. Teeth can slowly drift back after braces or aligners, and retainers help hold them in their new position. Retainers can be fixed or removable, and we'll explain which suits you and how long to wear it.",
  },
  {
    question: "Do you offer weekend appointments?",
    answer:
      "Yes, we are open 7 days a week. Hours are 9:00 AM to 11:00 PM on Saturday, Sunday and Monday to Thursday, and 1:00 PM to 9:00 PM on Friday. Call +973 1777 7234 or book online.",
  },
];

function Accordion({
  items,
  initialOpen = -1,
}: {
  items: { title: string; body: string }[];
  initialOpen?: number;
}) {
  const [open, setOpen] = useState(initialOpen);

  return (
    <div className="border-t border-gray-200">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.title} className="border-b border-gray-200">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span className="font-heading text-base font-bold text-gray-900">{item.title}</span>
              <ChevronDown className={`h-4 w-4 shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen && <p className="pb-4 text-sm leading-relaxed text-gray-600">{item.body}</p>}
          </div>
        );
      })}
    </div>
  );
}

export default function OrthodonticsClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <article>
      <section className="bg-white">
        <div className="container grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Orthodontics
            </p>
            <h1 className="font-heading text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-5xl">
              Orthodontic Care That Fits in With Real Life.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
              Braces and clear aligners for children, teens and adults, planned around your schedule and your family&apos;s.
            </p>
            <Button
              onClick={() => setIsModalOpen(true)}
              size="lg"
              className="mt-8 bg-primary font-semibold text-white hover:bg-primary/90"
            >
              Book Consultation
            </Button>
          </div>
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 sm:min-h-[360px]">
            <Image
              src="/DSC02180.webp"
              alt="Patient smiling during an orthodontic consultation at Mazaya Dental Center"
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
          <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
            Orthodontics in Bahrain. Anything but Ordinary.
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-gray-600 sm:text-base">
            <p>
              Orthodontics is the area of dentistry that looks at how your teeth and jaws line up. Treatment can straighten crooked or crowded teeth, improve the way your upper and lower teeth fit together, and make teeth easier to keep clean. That supports your long-term oral health as well as your smile.
            </p>
            <p>
              At Mazaya Dental Center, we recommend care based on what your teeth need now, with their long-term health in mind. We are a fully digital practice, which helps us plan your treatment carefully and show you clearly what we find. Whether you are a parent asking about your child&apos;s growing teeth, a teenager thinking about braces, or an adult who always wanted straighter teeth, you are welcome here.
            </p>
            <p>
              Comfort matters too. Feeling nervous? Tell us. Our team understands dental anxiety, and extra comfort options are available if you need them.
            </p>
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
            <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
              Everyday Orthodontic Care. And More When You Need It.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
              At Mazaya Dental Center, your comfort comes first. Not sure which option suits you? That&apos;s okay. Tell us your concerns and we&apos;ll take it from there.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {treatments.map((item) => (
              <article key={item.id} id={item.id} className="flex flex-col rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary">
                  {item.number}
                </div>
                <h3 className="font-heading text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">{item.body}</p>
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
              src="/DSC02182.webp"
              alt="Comfortable treatment chair in an orthodontic room at Mazaya Dental Center"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
              Great Orthodontics Starts with Feeling Comfortable.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
              Settle into the chair, choose something to watch and let us take care of the rest. We&apos;ve thought about the details that can make time at the dentist feel a little more comfortable.
            </p>
            <div className="mt-6">
              <Accordion items={comfortItems} initialOpen={0} />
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
            <FaqList />
          </div>
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className="container max-w-3xl py-14 text-center">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            Ready to find out what your teeth need?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
            Book a consultation and we&apos;ll talk through your options, with no pressure to decide on the day.
          </p>
          <Button
            onClick={() => setIsModalOpen(true)}
            size="lg"
            className="mt-6 bg-white font-semibold text-primary hover:bg-white/90"
          >
            Book Consultation
          </Button>
        </div>
      </section>

      <BookAppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </article>
  );
}

function FaqList() {
  const [open, setOpen] = useState(-1);

  return (
    <>
      {faqs.map((faq, index) => {
        const isOpen = open === index;
        return (
          <div key={faq.question} className="border-b border-gray-200">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span className="text-sm font-semibold text-gray-900 sm:text-base">{faq.question}</span>
              <ChevronDown className={`h-4 w-4 shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen && (
              <p className="pb-4 text-sm leading-relaxed text-gray-600">
                {faq.links ? (
                  <>
                    Many dental guidelines suggest a first orthodontic check at around age 7, but there is no strict rule. A visit at that age doesn&apos;t mean treatment starts; it lets us watch jaw growth and spot crowding early. See us sooner if you notice early or late loss of baby teeth, crowded teeth, a jaw that shifts, mouth breathing or long-term thumb-sucking. Early care can include{" "}
                    <a href="#space-maintainers" className="font-medium text-primary underline underline-offset-2">
                      space maintainers
                    </a>{" "}
                    or{" "}
                    <a href="#jaw-growth" className="font-medium text-primary underline underline-offset-2">
                      jaw growth guidance
                    </a>
                    .
                  </>
                ) : (
                  faq.answer
                )}
              </p>
            )}
          </div>
        );
      })}
    </>
  );
}
