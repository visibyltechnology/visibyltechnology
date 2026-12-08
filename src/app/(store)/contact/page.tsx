import CorporatePage from "@/components/CorporatePage";
import ContactForm from "@/components/ContactForm";

const contact = [
  {
    title: "Email us",
    description: "contact@visibyltechnologies.biz — send enquiries, project requests and questions directly to our team.",
    label: "Official company email",
    href: "mailto:contact@visibyltechnologies.biz",
  },
  {
    title: "WhatsApp",
    description: "+234 905 597 7663 — message our team directly for enquiries, project discussions and support.",
    label: "Direct contact",
    href: "https://wa.me/2349055977663?text=Hello%20Visibyl%20Technologies,%20I%20would%20like%20to%20make%20an%20enquiry.",
  },
  {
    title: "Visit our office",
    description: "Office 10, B's Plaza, Ologuneru Road, Eleyele, Ibadan, Oyo State, Nigeria.",
    label: "Office location",
    href: "https://www.google.com/maps/search/?api=1&query=Office%2010%2C%20B%27s%20Plaza%2C%20Ologuneru%20Road%2C%20Eleyele%2C%20Ibadan%2C%20Nigeria",
  },
  {
    title: "Project enquiries",
    description: "Tell us about your organisation, the challenge you want to solve and the outcome you are aiming for.",
    label: "Start a project",
  },
  {
    title: "Product enquiries",
    description: "Ask about Visbuy, Visara, VisPlay or our business and school management solutions.",
    label: "Explore the ecosystem",
  },
];

export default function ContactPage() {
  return (
    <>
      <CorporatePage
        eyebrow="Contact Visibyl"
        title="Let’s talk about what you want to build."
        intro="Whether you are exploring a new digital product, improving business operations or looking for a technology partner, our team is ready to hear from you."
        cards={contact}
        cta="Message us on WhatsApp"
        ctaText="Email contact@visibyltechnologies.biz, visit us at Office 10, B’s Plaza, Ologuneru Road, Eleyele, Ibadan, Oyo State, Nigeria, or message our team on WhatsApp."
      />
      <ContactForm />
    </>
  );
}
