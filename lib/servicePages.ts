export type ServiceLink = {
  phrase: string;
  href: string;
};

export type ServiceTreatment = {
  id: string;
  number: string;
  title: string;
  body: string;
  link?: ServiceLink;
};

export type ServicePage = {
  slug: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subheading: string;
  heroButton: string;
  heroButtonHref?: string;
  heroImage: string;
  heroAlt: string;
  introTitle: string;
  intro: { text: string; link?: ServiceLink }[];
  treatmentsTitle: string;
  treatmentsIntro: string;
  treatments: ServiceTreatment[];
  comfortImage: string;
  comfortAlt: string;
  comfortTitle: string;
  comfortIntro: string;
  comfortItems: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  ctaButtonHref?: string;
};

export const servicePages: ServicePage[] = [
  {
    slug: "pedodontics",
    eyebrow: "Pedodontics",
    title: "Pedodontics",
    metaTitle: "Pedodontics in Isa Town, Bahrain",
    metaDescription:
      "Check-ups, prevention and treatment for infants and children at Mazaya Dental Center in Isa Town, Bahrain.",
    h1: "Children's Dental Care, From the First Tooth Onwards.",
    subheading:
      "Check-ups, prevention and treatment for infants and children, so healthy smiles start early and stay that way.",
    heroButton: "Book a Visit",
    heroButtonHref: "/contact",
    heroImage: "/DSC02187.webp",
    heroAlt: "Young child smiling during a dental check-up at Mazaya Dental Center",
    introTitle: "A Pediatric Dentist for Growing Smiles.",
    intro: [
      {
        text: "Pedodontics is dental care designed around children. Baby teeth may be temporary, but they help children chew, speak clearly and keep space for the adult teeth underneath. Looking after them is the best start for the teeth that follow.",
      },
      {
        text: "At Mazaya Dental Center, we put prevention first: regular check-ups, fluoride and sealants to protect teeth before problems start. When a child does need treatment, from a deep cavity to a knock to the mouth, we explain what we are doing in plain words, to you and to them.",
      },
      {
        text: "Early, friendly visits also help children get used to the dentist, which makes later appointments easier. Worried about your child's first visit? Tell us, and we'll plan it around them.",
      },
    ],
    treatmentsTitle: "Everything Your Child's Smile Needs, Under One Roof.",
    treatmentsIntro:
      "From a first check-up to treatment when something goes wrong, here is what our pedodontics team can help with. Not sure what your child needs? Tell us what you've noticed and we'll take it from there.",
    treatments: [
      {
        id: "checkups",
        number: "01",
        title: "Dental Check-ups for Infants and Children",
        body: "Regular visits let us look at your child's teeth, gums and bite, talk through brushing and snacks, and spot small problems before they grow. Starting early also makes the dentist feel familiar.",
      },
      {
        id: "fluoride",
        number: "02",
        title: "Fluoride Treatments to Prevent Cavities",
        body: "Fluoride strengthens tooth enamel and makes it more resistant to decay. We can apply it in the clinic and advise on the right toothpaste for your child's age.",
      },
      {
        id: "sealants",
        number: "03",
        title: "Dental Sealants for Cavity Protection",
        body: "Back teeth have deep grooves where food and bacteria collect. A sealant is a thin protective coating over those grooves. It is usually quick to place and doesn't need drilling.",
      },
      {
        id: "pulp",
        number: "04",
        title: "Pulpotomy and Pulpectomy (Root Canal for Kids)",
        body: "When decay or injury reaches the soft centre of a baby tooth, treating the nerve tissue can often save the tooth. A pulpotomy removes the affected upper part and a pulpectomy removes all of it. Keeping the tooth helps it hold space for the adult tooth.",
      },
      {
        id: "space-maintainers",
        number: "05",
        title: "Space Maintainers for Early Tooth Loss",
        body: "If a baby tooth is lost too soon, nearby teeth can drift into the gap. A space maintainer keeps the space open until the adult tooth is ready to come through. If crowding is a concern later, we can also talk about orthodontic care.",
        link: { phrase: "orthodontic care", href: "/departments" },
      },
      {
        id: "trauma",
        number: "06",
        title: "Treatment of Dental Trauma in Children",
        body: "Falls and knocks are part of growing up. If your child chips, cracks, loosens or loses a tooth, call us as soon as you can. We'll examine the tooth, explain what happened and what treatment, if any, is needed.",
      },
      {
        id: "habits",
        number: "07",
        title: "Habit Counseling (Thumb-Sucking, Pacifier Use)",
        body: "These habits are normal in young children, but if they carry on for years they can affect how teeth and jaws develop. We talk with you and your child in a supportive way, with no blame, and suggest practical steps.",
      },
    ],
    comfortImage: "/DSC02182.webp",
    comfortAlt: "Child and parent talking with a member of the dental team at Mazaya Dental Center",
    comfortTitle: "Easier Visits for Children. And for Parents.",
    comfortIntro:
      "A good first experience can shape how a child feels about the dentist for years. We keep visits calm, explain things simply and make sure you always know what is happening.",
    comfortItems: [
      {
        title: "Explained at Their Level",
        body: "We tell your child what we are about to do in simple, honest words before we do it, so nothing comes as a surprise. If they are worried, we slow down.",
      },
      {
        title: "A First Visit That Is Easy to Say Yes To",
        body: "If your child is nervous or very young, the first visit can start with a look and a chat so they can get to know us. We'll go at their pace and let you know what we found.",
      },
      {
        title: "Answers for Parents",
        body: "You know your child best, so we listen first. We'll talk through brushing, snacks, bottle and pacifier habits and anything else on your mind, and give you time to ask questions.",
      },
      {
        title: "Open 7 Days",
        body: "Appointments are easier around school and work when you have choices. We are open Monday to Thursday and Saturday to Sunday from 9:00 AM to 11:00 PM, and on Fridays from 1:00 PM to 9:00 PM.",
      },
      {
        title: "Care for the Whole Family",
        body: "Parents and siblings can be looked after at Mazaya too, so the family can plan visits in one place. As your child grows, our other departments, including orthodontics, are here when needed.",
      },
    ],
    faqs: [
      {
        question: "When should my child first see a dentist?",
        answer:
          "Many dental bodies advise a first visit when the first tooth appears or by the first birthday, whichever comes first. This early visit is mostly about checking development and giving you advice on cleaning, feeding and habits. It also helps your child get used to the dental team.",
      },
      {
        question: "Are baby teeth really that important?",
        answer:
          "Yes. Baby teeth help children chew and speak, and they hold space for the adult teeth. Untreated decay in a baby tooth can cause pain and infection, and losing a tooth too early can cause crowding later. Brushing twice a day, with an adult helping until your child can do it well alone (often around age 7 or 8), protects them.",
      },
      {
        question: "Is fluoride safe for children?",
        answer:
          "In the right amount, yes. Fluoride is widely recommended to help prevent cavities. Too much while teeth are forming can cause faint white marks, so a smear of fluoride toothpaste is commonly advised under age 3 and a pea-sized amount from 3 to 6, with an adult supervising. We'll advise what suits your child.",
      },
      {
        question: "What are dental sealants, and do they hurt?",
        answer:
          "A sealant is a thin coating that protects the deep grooves of back teeth from decay. It is usually painless and doesn't need drilling. Sealants wear over time, so we check them at routine visits.",
      },
      {
        question: "Why would a baby tooth need a root canal?",
        answer:
          "If decay or an injury reaches the nerve inside a baby tooth, it can become painful or infected. A pulpotomy or pulpectomy treats the nerve tissue so the tooth can stay in place until the adult tooth is ready. Saving the tooth helps keep the space the adult tooth needs.",
      },
      {
        question: "What should I do if my child knocks out a tooth?",
        answer:
          "Call us straight away. If it is a baby tooth, don't put it back, as that can harm the adult tooth underneath. If it is an adult tooth, hold it by the crown (the white part), never the root, rinse it gently if dirty and, if you can, place it back in the socket. If not, keep it in milk and come in immediately. If your child hit their head or is drowsy or vomiting, go to an emergency department first.",
      },
      {
        question: "My child is scared of the dentist. Can you help?",
        answer:
          "Yes. Tell us beforehand and we'll plan the visit around them. We explain each step in simple words, go at their pace and can start with just a look and a chat. Please also tell us about any past bad experiences.",
      },
    ],
    ctaTitle: "Ready to book your child's visit?",
    ctaBody: "We'll talk through what they need and answer your questions.",
    ctaButton: "Book a Visit",
    ctaButtonHref: "/contact",
  },
  {
    slug: "implantology",
    eyebrow: "Implantology",
    title: "Implantology",
    metaTitle: "Implantology in Isa Town, Bahrain",
    metaDescription:
      "Dental implants for one missing tooth, several, or a full set at Mazaya Dental Center in Isa Town, Bahrain.",
    h1: "Dental Implants That Help You Chew and Smile Again.",
    subheading:
      "Durable, natural-looking tooth replacement for one missing tooth, several, or a full set, planned carefully around you.",
    heroButton: "Book Consultation",
    heroImage: "/DSC02180.webp",
    heroAlt: "Dental implant model beside a natural-looking crown at Mazaya Dental Center",
    introTitle: "Replacing Missing Teeth, Step by Step.",
    intro: [
      {
        text: "A dental implant is a small post, usually made of titanium, that is placed in the jawbone to take the place of a missing tooth root. Once it has healed and fused with the bone, it can support a crown, a bridge or a denture. The aim is a replacement tooth that feels secure, looks natural and lets you eat and speak with confidence.",
        link: { phrase: "crown, a bridge or a denture", href: "/departments/prosthodontics" },
      },
      {
        text: "Implants are a bigger decision than a filling, so we start with listening. We'll look at your teeth, gums and jawbone, explain whether implants suit you, and set out your options, including alternatives, before anything begins. As a fully digital practice, we use digital tools to plan your care.",
      },
      {
        text: "Losing a tooth can affect how you eat, how you speak and how you feel about smiling. If that sounds familiar, you don't have to work out the next step alone.",
      },
    ],
    treatmentsTitle: "From One Missing Tooth to a Full Smile Rebuild.",
    treatmentsIntro:
      "Every mouth is different, so the right plan depends on how many teeth are missing and the condition of your bone and gums. Here is what our implantology team can help with.",
    treatments: [
      {
        id: "placement",
        number: "01",
        title: "Dental Implant Placement (Single, Multiple or Full-Mouth)",
        body: "A single implant replaces one tooth without relying on the teeth beside it. Several implants can support a bridge or replace multiple teeth, and a full-mouth plan can restore an entire set. We'll explain which suits your situation and what the healing stages involve.",
      },
      {
        id: "bone-graft",
        number: "02",
        title: "Bone Grafting for Implant Support",
        body: "An implant needs enough healthy bone to hold it. If bone has been lost after a tooth was removed or because of gum disease, a bone graft can rebuild that support first. We'll tell you if you need one, and why.",
      },
      {
        id: "sinus-lift",
        number: "03",
        title: "Sinus Lift Surgery for Upper Jaw Implants",
        body: "In the upper back jaw, the sinus can sit close to where an implant would go. A sinus lift raises the sinus floor and adds bone beneath it, creating room for an implant to be placed securely.",
      },
      {
        id: "all-on",
        number: "04",
        title: "All-on-4 or All-on-6 Implant-Supported Dentures",
        body: "When most or all teeth in a jaw are missing, a full set of teeth can be held in place by four or six implants. This can feel more secure than a loose conventional denture. Whether it suits you depends on your bone and general health.",
      },
      {
        id: "maintenance",
        number: "05",
        title: "Implant Maintenance and Repair",
        body: "Implants need care like natural teeth. Regular check-ups and professional cleaning help keep the implant and surrounding gum healthy, and if a crown loosens or a part wears, we can look at repairing it.",
      },
      {
        id: "soft-tissue",
        number: "06",
        title: "Soft Tissue Grafting Around Implants",
        body: "Healthy gum around an implant helps protect it and keeps the result looking natural. If the gum is thin or has receded, a soft tissue graft can add strength and cover. Gum health is also covered by our periodontics department.",
      },
    ],
    comfortImage: "/DSC02182.webp",
    comfortAlt: "Dentist explaining a treatment plan to a patient at Mazaya Dental Center",
    comfortTitle: "Your Implant Journey, Explained at Every Stage.",
    comfortIntro:
      "Implant treatment happens in stages, and knowing what comes next makes every stage easier. We take the time to explain, so you can decide with confidence.",
    comfortItems: [
      {
        title: "Your Plan, Explained",
        body: "Before treatment starts, we'll go through each stage, what it involves and roughly how long it may take, along with any alternatives. You will have time to ask questions and no pressure to decide on the day.",
      },
      {
        title: "Comfort During Treatment",
        body: "Feeling anxious about surgery is common. Tell us, and we'll talk through how we can make your visits comfortable and what you can expect on the day.",
      },
      {
        title: "Planned Digitally",
        body: "As a fully digital practice, we use digital tools to examine your mouth and plan your care. We'll show you what we see so you can understand the recommendation.",
      },
      {
        title: "Open 7 Days",
        body: "Follow-up visits matter during healing, and they are easier to keep when you have choices. We are open Monday to Thursday and Saturday to Sunday from 9:00 AM to 11:00 PM, and on Fridays from 1:00 PM to 9:00 PM.",
      },
      {
        title: "Looking After Your Implants",
        body: "An implant can last many years with good care, and we're here after treatment too. We'll show you how to clean around it and when to come back for check-ups. If your gums need attention, our other departments can help.",
      },
    ],
    faqs: [
      {
        question: "How long do dental implants last?",
        answer:
          "With good care, many implants last for many years, and some for decades, but no one can promise a set lifespan. The crown on top can wear and may need replacing sooner. Cleaning well, avoiding smoking and keeping up regular check-ups give your implant the best chance.",
      },
      {
        question: "Is getting a dental implant painful?",
        answer:
          "The area is numbed with local anaesthetic, so you shouldn't feel pain during placement. Afterwards, soreness, swelling and mild bruising for a few days are common and can usually be managed with the pain relief and aftercare we advise. Contact us if pain is severe or gets worse instead of better.",
      },
      {
        question: "How long does implant treatment take?",
        answer:
          "Usually several months from start to finish. After the implant is placed, the bone needs time to fuse with it, often around three to six months, before the final tooth is fitted. A bone graft or sinus lift can add healing time. We'll give you a realistic timeline for your case.",
      },
      {
        question: "Do I need a bone graft or sinus lift?",
        answer:
          "Not everyone does. If your jawbone is thin or short, or the sinus sits close to the upper jaw, a graft or sinus lift can create the support an implant needs. Your examination and scans show whether you need either.",
      },
      {
        question: "What is the difference between implants, bridges and dentures?",
        answer:
          "A bridge uses the teeth either side of the gap for support, and a denture sits on the gums and can be removed. An implant stands on its own in the bone and doesn't rely on neighbouring teeth. Implants need surgery and more time, so the best option depends on your health, budget and preferences. We'll explain each honestly.",
      },
      {
        question: "What are All-on-4 and All-on-6?",
        answer:
          "They are ways of supporting a full arch of teeth on four or six implants, instead of one implant per tooth. They may suit people who are missing most or all teeth in a jaw and want something more secure than a conventional denture. Suitability depends on your bone and gum health.",
      },
      {
        question: "How do I look after my implants?",
        answer:
          "Brush twice a day and clean between the teeth and around the implant as we show you. Gums around implants can become inflamed, so regular check-ups and professional cleaning matter. Tell us promptly if the area bleeds, feels loose or is sore.",
      },
      {
        question: "How much do dental implants cost?",
        answer:
          "The cost depends on how many implants you need, whether you need grafting or a sinus lift, and the type of replacement tooth or denture. We can give an accurate figure after your assessment. Mazaya offers in-house payment plans and is affiliated with several local and international insurance providers, so ask our team what applies to your treatment.",
      },
    ],
    ctaTitle: "Ready to talk about replacing a missing tooth?",
    ctaBody: "Book a consultation and we'll go through your options with you.",
    ctaButton: "Book Consultation",
  },
  {
    slug: "prosthodontics",
    eyebrow: "Prosthodontics",
    title: "Prosthodontics",
    metaTitle: "Prosthodontics in Isa Town, Bahrain",
    metaDescription:
      "Crowns, bridges and dentures at Mazaya Dental Center in Isa Town, Bahrain, planned around how you eat, speak and live.",
    h1: "Crowns, Bridges and Dentures That Restore Your Smile.",
    subheading:
      "Repair damaged teeth, replace missing ones and improve how your smile looks, with care planned around how you eat, speak and live.",
    heroButton: "Book Consultation",
    heroImage: "/DSC02180.webp",
    heroAlt: "Dentist showing a patient a new crown design on screen at Mazaya Dental Center",
    introTitle: "Restoring Teeth, Function and Confidence.",
    intro: [
      {
        text: "Prosthodontics is the part of dentistry that restores damaged teeth and replaces missing ones. That can mean a crown over a weak tooth, a bridge or denture to fill a gap, veneers to change how a tooth looks, or a plan to rebuild a whole mouth. The goal is the same each time: teeth that work well, feel comfortable and look natural.",
      },
      {
        text: "We start by understanding what is bothering you, whether that is a broken tooth, difficulty chewing or simply not liking your smile, and then explain the options and what each involves. As a fully digital practice, we use digital tools to plan your care. Mazaya also offers One-Day Dentistry, which lets patients receive crowns, bridges and other restorations in a single visit where suitable.",
      },
      {
        text: "If you are replacing a tooth, we'll also tell you honestly whether a bridge, denture or dental implant fits you best.",
      },
    ],
    treatmentsTitle: "Repair, Replace or Refresh: Choose What You Need.",
    treatmentsIntro:
      "Some patients come in with one broken tooth, others with a long list of concerns. Either way, we'll explain the options in plain words and let you decide at your own pace.",
    treatments: [
      {
        id: "crowns",
        number: "01",
        title: "Crowns, Bridges and Veneers",
        body: "A crown is a cap that covers and protects a weak or damaged tooth. A bridge replaces a missing tooth by joining a new tooth to the teeth beside the gap. A veneer is a thin shell on the front of a tooth that can change its shape or colour. Where suitable, crowns and bridges can be completed in a single visit through our One-Day Dentistry service.",
      },
      {
        id: "dentures",
        number: "02",
        title: "Complete and Partial Dentures",
        body: "A complete denture replaces all the teeth in a jaw, while a partial denture fills the gaps when some natural teeth remain. Both are removable and made to fit your mouth. They can take a little time to get used to, and we'll help you through that stage.",
      },
      {
        id: "full-mouth",
        number: "03",
        title: "Full-Mouth Rehabilitation",
        body: "When many teeth are worn, damaged or missing, treating them one by one may not be enough. A full-mouth plan looks at your bite, gums and teeth together and sets out the treatment in stages, so everything works as a whole.",
      },
      {
        id: "smile",
        number: "04",
        title: "Smile Makeover with Cosmetic Restorations",
        body: "If you'd like to change the shape, colour, size or spacing of your teeth, a smile makeover can combine restorations such as veneers and crowns. We'll talk about what you want, what is realistic and what is best for your teeth's health.",
      },
      {
        id: "tmj",
        number: "05",
        title: "TMJ (Jaw Joint) Treatment",
        body: "The jaw joints sit just in front of your ears. If you have jaw pain, clicking, difficulty opening your mouth or regular headaches, they may be involved, though other causes are possible. We'll examine your jaw and bite first, then explain what we find and what can help.",
      },
      {
        id: "dsd",
        number: "06",
        title: "Digital Smile Design (DSD)",
        body: "Digital smile design is a planning approach that uses digital tools to preview proposed changes before treatment starts. It helps you picture the plan, talk through it and ask for adjustments, so you are involved in the decision.",
      },
    ],
    comfortImage: "/DSC02182.webp",
    comfortAlt: "Patient relaxing in a treatment chair at Mazaya Dental Center while the dentist explains the plan",
    comfortTitle: "Restorative Care That Respects Your Time.",
    comfortIntro:
      "Restorative work should fit your life as well as your teeth. We aim to keep things clear, comfortable and as convenient as we can.",
    comfortItems: [
      {
        title: "Your Options, Honestly Explained",
        body: "We'll listen to what you want, explain what we've found and set out your options, including simpler ones. You'll have time to ask questions before anything is decided.",
      },
      {
        title: "A Plan You Can See",
        body: "As a fully digital practice, we use digital tools to examine your teeth and plan treatment. Where it helps, we'll show you what is proposed so you can picture the outcome and tell us what you think.",
      },
      {
        title: "Fewer Visits, Where Suitable",
        body: "Through our One-Day Dentistry service, crowns, bridges and other restorations can be completed in a single visit. Not every case suits this, so we'll tell you what is possible for yours.",
      },
      {
        title: "Open 7 Days",
        body: "We are open Monday to Thursday and Saturday to Sunday from 9:00 AM to 11:00 PM, and on Fridays from 1:00 PM to 9:00 PM, so you can choose a time that works around work and family.",
      },
      {
        title: "Nervous About Treatment?",
        body: "If you feel anxious about dental work, tell us. We'll explain each step before we begin and go at a pace that suits you.",
      },
    ],
    faqs: [
      {
        question: "How long do dental crowns last?",
        answer:
          "Many crowns last 10 to 15 years or longer, but no one can promise a set lifespan. It depends on the tooth, how well you clean around it and habits such as teeth grinding or biting hard objects. Regular check-ups help us spot wear early.",
      },
      {
        question: "What is the difference between a crown and a veneer?",
        answer:
          "A crown covers the whole tooth and is used to protect a weak, broken or heavily filled tooth. A veneer is a thin shell bonded to the front of a tooth, mainly to change its look. Veneers suit teeth that are otherwise healthy, so we'll check which fits your situation.",
      },
      {
        question: "Can I get a crown or bridge in one visit?",
        answer:
          "Often yes, where suitable. Mazaya offers One-Day Dentistry, which lets patients receive crowns, bridges and other restorations in a single visit. Whether it works for you depends on the tooth and the treatment, and we'll tell you at your assessment.",
      },
      {
        question: "Should I choose a bridge, a denture or an implant?",
        answer:
          "It depends on your teeth, your gums, your health and what matters most to you. A bridge relies on the teeth beside the gap, a denture is removable, and an implant stands on its own but involves surgery and more time. We'll explain the pros and cons of each, including dental implants.",
      },
      {
        question: "Will dentures affect how I eat and speak?",
        answer:
          "There is usually an adjustment period. Eating and speaking can feel different at first, and many people start with softer foods and practise reading aloud. If a denture rubs or feels loose, come back and we can adjust it rather than leaving you to put up with it.",
      },
      {
        question: "What happens in a smile makeover?",
        answer:
          "It starts with a conversation about what you'd like to change, followed by an examination and a plan. We'll explain the treatments involved, such as veneers or crowns, and what the stages are. Digital smile design can help you picture the plan before treatment begins.",
      },
      {
        question: "What are the signs of a jaw joint (TMJ) problem?",
        answer:
          "Common signs include jaw pain, clicking or locking, difficulty opening wide, headaches, and pain when chewing. Teeth grinding can also play a part. These symptoms can have other causes, so book an examination rather than guessing, and we'll explain what we find.",
      },
      {
        question: "How much does prosthodontic treatment cost?",
        answer:
          "The cost depends on the treatment, the number of teeth involved and the materials used, so we can give an accurate figure after your assessment. Mazaya offers in-house payment plans and is affiliated with several local and international insurance providers. Cover for cosmetic work often differs, so ask our team what applies.",
      },
    ],
    ctaTitle: "Ready to repair, replace or refresh your smile?",
    ctaBody: "Book a consultation and we'll talk through your options.",
    ctaButton: "Book Consultation",
  },
  {
    slug: "periodontics",
    eyebrow: "Periodontics",
    title: "Periodontics",
    metaTitle: "Periodontics in Isa Town, Bahrain",
    metaDescription:
      "Gum care for bleeding gums and gum disease at Mazaya Dental Center in Isa Town, Bahrain.",
    h1: "Gum Care That Protects Your Teeth for the Long Term.",
    subheading:
      "Diagnosis and treatment for gum problems, from bleeding gums to advanced gum disease, explained clearly and planned around you.",
    heroButton: "Book Consultation",
    heroImage: "/DSC02187.webp",
    heroAlt: "Dental team member examining a patient's gums at Mazaya Dental Center",
    introTitle: "Healthy Gums Are the Foundation of a Healthy Smile.",
    intro: [
      {
        text: "Your gums and the bone beneath them hold your teeth in place. When they become inflamed or infected, teeth can loosen over time, even if they look fine. Periodontics is the area of dentistry that looks after those supporting tissues.",
      },
      {
        text: "Gum disease often starts quietly. Bleeding when you brush, swollen or tender gums, a persistent bad taste or gums that seem to be pulling back are common early signs. Early gum disease (gingivitis) can usually be reversed with good care. More advanced disease (periodontitis) can't be reversed, but it can be controlled, and the sooner it's treated, the more of your natural teeth you are likely to keep.",
      },
      {
        text: "At Mazaya Dental Center, we examine your gums carefully, explain what we find without and set out a plan. As a fully digital practice, we use digital tools to support that planning.",
      },
      {
        text: "Healthy gums also matter for other treatment, including orthodontics and dental implants, so gum care can be part of your wider treatment plan.",
      },
    ],
    treatmentsTitle: "From a Deep Clean to Advanced Gum Care.",
    treatmentsIntro:
      "Treatment depends on how far gum disease has progressed and what your gums and bone need. Here is what our periodontics team can help with.",
    treatments: [
      {
        id: "gum-disease",
        number: "01",
        title: "Diagnosis and Treatment of Gum Disease (Gingivitis and Periodontitis)",
        body: "We examine your gums, check for pockets that have formed around the teeth and look at how much bone support remains, using X-rays where needed. Then we explain which stage you are at and what treatment will help.",
      },
      {
        id: "scaling",
        number: "02",
        title: "Scaling and Root Planing (Deep Cleaning)",
        body: "This is a deeper clean than a routine scale. It removes plaque and hardened tartar from above and below the gumline and smooths the tooth roots so gums can heal and reattach more easily. It may take more than one visit, and the area is usually numbed for comfort.",
      },
      {
        id: "gum-graft",
        number: "03",
        title: "Gum Grafting for Receding Gums",
        body: "When gums pull back, the roots of your teeth can become exposed, sensitive and more prone to decay. A gum graft adds tissue to cover exposed roots and protect them. We'll first look for the cause, such as gum disease or brushing too hard, so it doesn't happen again.",
      },
      {
        id: "bone",
        number: "04",
        title: "Bone Grafting for Jawbone Preservation",
        body: "Advanced gum disease or a tooth removal can leave the jawbone thinner. A bone graft helps preserve or rebuild that support, which can protect neighbouring teeth and keep options open for later treatment such as dental implants.",
      },
      {
        id: "surgery",
        number: "05",
        title: "Periodontal Surgery for Advanced Gum Disease",
        body: "If deep pockets remain after a deep clean, surgery lets us reach and clean the roots properly and reshape damaged tissue. It is usually considered when other treatment hasn't been enough, and we'll explain each step before you decide.",
      },
      {
        id: "laser",
        number: "06",
        title: "Laser Gum Treatments",
        body: "Lasers can be used on gum tissue in certain situations. We'll tell you whether a laser approach suits your condition, how it compares with other options and what to expect.",
      },
    ],
    comfortImage: "/DSC02182.webp",
    comfortAlt: "Patient talking with a dentist in a treatment room at Mazaya Dental Center",
    comfortTitle: "Gum Care Without Judgement.",
    comfortIntro:
      "Many people put off a gum check because they feel embarrassed or worried about what they'll hear. We understand, and we'd rather help you move forward than make you feel bad about the past.",
    comfortItems: [
      {
        title: "No Judgement, Just a Plan",
        body: "We'll explain what we find in plain words, show you where the problem areas are and set out the options. You'll have time to ask questions, and you decide what happens next.",
      },
      {
        title: "Comfort During Treatment",
        body: "The area is usually numbed for deeper cleaning and gum procedures. If you feel anxious, tell us at the start, and we'll talk through what to expect and go at a pace that suits you.",
      },
      {
        title: "Planned Digitally",
        body: "As a fully digital practice, we use digital tools to examine and plan your care. We'll show you what we see, so you can understand why we recommend what we do.",
      },
      {
        title: "Open 7 Days",
        body: "Gum treatment often needs follow-up visits, so convenient times help. We are open Monday to Thursday and Saturday to Sunday from 9:00 AM to 11:00 PM, and on Fridays from 1:00 PM to 9:00 PM.",
      },
      {
        title: "Keeping Gums Healthy Between Visits",
        body: "What you do at home matters as much as treatment. We'll show you how to brush and clean between your teeth for your own mouth, and advise when to come back for review so improvements last.",
      },
    ],
    faqs: [
      {
        question: "What are the signs of gum disease?",
        answer:
          "Common signs include bleeding when you brush or floss, red, swollen or tender gums, bad breath that doesn't go away, gums that pull back from the teeth and teeth that feel loose. Early gum disease can cause little or no pain, so don't wait for it to hurt before booking a check.",
      },
      {
        question: "Why do my gums bleed when I brush?",
        answer:
          "Most often it is because plaque has built up along the gumline and the gums are inflamed. Brushing more gently and more thoroughly, and cleaning between your teeth, often helps. If bleeding continues for more than a week or two, have it checked, as it can be an early sign of gum disease.",
      },
      {
        question: "Can gum disease be reversed?",
        answer:
          "Early gum disease (gingivitis) usually can be, with professional cleaning and good home care. Advanced gum disease (periodontitis) can't be reversed, but treatment can stop it getting worse and help you keep your teeth. The earlier it is found, the better the outlook.",
      },
      {
        question: "Does a deep cleaning hurt?",
        answer:
          "The area is usually numbed, so you shouldn't feel pain during the procedure. Your gums may feel tender and your teeth sensitive for a few days afterwards. We'll tell you how to look after your mouth, and you should contact us if discomfort is severe or doesn't settle.",
      },
      {
        question: "Can receding gums grow back?",
        answer:
          "No, gum tissue doesn't regrow on its own. Treatment can stop recession getting worse, and a gum graft can cover exposed roots in suitable cases. We'll look for the cause first, such as gum disease, heavy brushing or a tooth position issue.",
      },
      {
        question: "When is gum surgery needed?",
        answer:
          "Surgery is usually considered when deep pockets remain after a deep cleaning and the gums can't be kept healthy otherwise. It gives us direct access to clean the roots and reshape damaged tissue. We'll explain why we recommend it and what the alternatives are.",
      },
      {
        question: "Can gum problems come back after treatment?",
        answer:
          "Yes, gum disease can return if plaque builds up again. That's why regular review visits and good cleaning at home matter so much. We'll agree a follow-up plan that suits your situation.",
      },
      {
        question: "How much does gum treatment cost, and is it covered by insurance?",
        answer:
          "The cost depends on how advanced the problem is and which treatment you need, so we can give an accurate figure after your assessment. Mazaya offers in-house payment plans and is affiliated with several local and international insurance providers. Cover for gum treatment varies, so ask our team what applies.",
      },
    ],
    ctaTitle: "Noticed bleeding or sore gums?",
    ctaBody: "Book a consultation and we'll find out what is going on.",
    ctaButton: "Book Consultation",
  },
  {
    slug: "endodontics",
    eyebrow: "Endodontics",
    title: "Endodontics",
    metaTitle: "Endodontics in Isa Town, Bahrain",
    metaDescription:
      "Root canal treatment and tooth pain relief at Mazaya Dental Center in Isa Town, Bahrain.",
    h1: "Tooth Pain Relief That Aims to Save Your Natural Tooth.",
    subheading:
      "Relief from tooth pain and infection, with treatment explained step by step so you know what to expect.",
    heroButton: "Book Consultation",
    heroImage: "/DSC02180.webp",
    heroAlt: "Dentist discussing a tooth X-ray with a patient at Mazaya Dental Center",
    introTitle: "Saving a Painful Tooth Starts Here.",
    intro: [
      {
        text: "Inside every tooth is soft tissue called the pulp, which contains nerves and blood vessels. When deep decay, a crack or an injury lets bacteria reach it, the pulp can become inflamed or infected. That often causes pain and, if left, can lead to an abscess and the loss of the tooth. Endodontics is the area of dentistry that treats the inside of the tooth, and root canal treatment is its best-known procedure.",
      },
      {
        text: "The aim is to remove the damaged pulp, clean the inside of the tooth and seal it, so you can keep your own tooth rather than have it taken out. With local anaesthetic, most patients find it comparable to having a filling.",
      },
      {
        text: "Pain that lingers after hot or cold drinks, pain when you bite, swelling, a darkening tooth or a pimple-like bump on the gum are all reasons to get a tooth checked. Please don't wait for the pain to settle; infection can keep spreading even when it eases.",
      },
      {
        text: "At Mazaya Dental Center, we'll examine the tooth, explain what is going on and go through your options before we begin. As a fully digital practice, we use digital tools to support diagnosis and planning.",
      },
    ],
    treatmentsTitle: "Treatments That Help Save Teeth, From First Visit to Second Chances.",
    treatmentsIntro:
      "Not every tooth problem is the same, so we start by finding out what is happening inside the tooth. Here is what our endodontics team can help with.",
    treatments: [
      {
        id: "rct",
        number: "01",
        title: "Root Canal Treatment (RCT)",
        body: "We numb the tooth, remove the infected or damaged pulp, clean and shape the inside, and seal it to keep bacteria out. A crown is often recommended afterwards to protect the tooth, and our prosthodontics department can help with that.",
      },
      {
        id: "apicoectomy",
        number: "02",
        title: "Apicoectomy (Root-End Surgery)",
        body: "Sometimes infection remains at the tip of the root after a root canal. An apicoectomy is a small surgical procedure that removes the infected tip and seals the end of the root. It can give a tooth another chance when other treatment hasn't worked.",
      },
      {
        id: "bleaching",
        number: "03",
        title: "Internal Bleaching for Discoloured Teeth",
        body: "A tooth that has had root canal treatment can darken over time. Internal bleaching places a whitening agent inside the tooth to lighten it from within. It is different from whitening the outside of your teeth, and we'll tell you whether it suits your tooth.",
      },
      {
        id: "cracked",
        number: "04",
        title: "Management of Cracked Teeth",
        body: "Cracks range from tiny surface lines to deep splits. Some can be protected with a crown or treated with a root canal, while others can't be saved. The sooner a cracked tooth is checked, the more options you are likely to have.",
      },
      {
        id: "trauma",
        number: "05",
        title: "Treatment of Dental Trauma and Abscesses",
        body: "A knock to a tooth or a spreading infection needs prompt attention. If you have an injured tooth or a swollen, painful gum, call us as soon as you can. We'll find the cause, treat the infection and explain what comes next.",
      },
      {
        id: "retreatment",
        number: "06",
        title: "Re-Treatment of Failed Root Canals",
        body: "Occasionally a tooth that had a root canal becomes painful or infected again. Re-treatment involves reopening the tooth, cleaning it again and resealing it. We'll explain what went wrong, if we can tell, and whether the tooth can be saved.",
      },
    ],
    comfortImage: "/DSC02187.webp",
    comfortAlt: "Dentist reassuring a patient before treatment at Mazaya Dental Center",
    comfortTitle: "Relief First. Then a Clear Plan.",
    comfortIntro:
      "Most people arrive with a sore tooth and a lot of worry about what a root canal involves. We'll deal with your pain and explain everything, so that you're not left guessing.",
    comfortItems: [
      {
        title: "We Start With Your Pain",
        body: "Tell us when you book if you are in pain or have swelling, and we'll do our best to see you as soon as we can. At your visit we'll find the cause, explain it in plain words and set out your options.",
      },
      {
        title: "Comfortable Treatment",
        body: "The tooth is numbed before treatment begins. If you feel anything or just need a break, let us know and we'll pause. Anxious about the procedure? Tell us, and we'll talk through each step first.",
      },
      {
        title: "A Clear Look Inside the Tooth",
        body: "As a fully digital practice, we use digital tools and X-rays to see what is happening inside the tooth. We'll show you what we found so the recommendation makes sense to you.",
      },
      {
        title: "Open 7 Days",
        body: "Tooth pain doesn't wait for a convenient day. We are open Monday to Thursday and Saturday to Sunday from 9:00 AM to 11:00 PM, and on Fridays from 1:00 PM to 9:00 PM.",
      },
      {
        title: "After Your Treatment",
        body: "Some soreness for a few days is common, and we'll tell you how to manage it and what to avoid while the tooth settles. We'll also advise on the final restoration, such as a filling or crown, and when to come back for a check.",
      },
    ],
    faqs: [
      {
        question: "How do I know if I need a root canal?",
        answer:
          "Common signs include pain that lingers after hot or cold, pain when biting or pressing on the tooth, swelling or tenderness of the gum, a darkening tooth and a pimple-like bump on the gum. Sometimes there are no symptoms at all and a problem only shows on an X-ray, so an examination is the only way to be sure.",
      },
      {
        question: "Is a root canal painful?",
        answer:
          "The tooth is numbed, so most people find the procedure itself comparable to having a filling. The pain that brings people in comes from the infection, and treatment usually relieves it. Soreness for a few days afterwards is common and can usually be managed with the pain relief we advise.",
      },
      {
        question: "How long does a root canal take?",
        answer:
          "It varies with the tooth and how complicated the canals are. Some are completed in one visit and others take two or more, with back teeth generally taking longer. We'll tell you what to expect for your tooth.",
      },
      {
        question: "Should I have a root canal or have the tooth removed?",
        answer:
          "Keeping your own tooth is usually preferred when it can be saved, because it avoids the extra steps and cost of replacing it. Some teeth can't be saved, though, and removal is the better choice. We'll explain both options honestly, including replacement choices such as dental implants.",
      },
      {
        question: "Will I need a crown after a root canal?",
        answer:
          "Often, especially for back teeth, because a tooth that has had root canal treatment can be more brittle. A crown helps protect it from cracking. We'll advise what your tooth needs, and in some cases a filling is enough.",
      },
      {
        question: "What is a tooth abscess, and is it an emergency?",
        answer:
          "An abscess is a pocket of infection, usually with pain, swelling, a bad taste or a bump on the gum. It needs prompt treatment, so call us as soon as you can. If you have facial swelling that is spreading, a fever, or difficulty swallowing or breathing, go to an emergency department straight away.",
      },
      {
        question: "Can a cracked tooth be saved?",
        answer:
          "Sometimes. It depends on how deep the crack goes and where it is. Small cracks can often be protected with a crown, and deeper ones may need a root canal. A crack that runs below the gumline often can't be saved. Early assessment gives you the most options.",
      },
      {
        question: "How much does root canal treatment cost?",
        answer:
          "The cost depends on the tooth, how complex the treatment is and whether you need a crown afterwards, so we can give an accurate figure after your assessment. Mazaya offers in-house payment plans and is affiliated with several local and international insurance providers. Ask our team what applies to your treatment.",
      },
    ],
    ctaTitle: "Toothache that won't go away?",
    ctaBody: "Book a consultation and we'll find out what's causing it.",
    ctaButton: "Book Consultation",
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}

export const departmentPagePaths: Record<number, string> = {
  1: "/departments/orthodontics",
  2: "/departments/pedodontics",
  3: "/departments/implantology",
  4: "/departments/prosthodontics",
  5: "/departments/periodontics",
  6: "/departments/endodontics",
};
