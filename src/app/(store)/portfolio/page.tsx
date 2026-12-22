import CorporatePage from "@/components/CorporatePage";

const projects = [
  { title: "VISBUY — E-commerce & BNPL", description: "Multi-merchant shopping platform with product discovery, cart and checkout.", label: "Commerce", href: "https://shop.visibyltechnologies.biz" },
  { title: "Timber Autos", description: "Automotive dealership website and vehicle showcase.", label: "Automotive", href: "https://timberautos.com.ng" },
  { title: "Iruoghene School", description: "School website with a connected school management platform.", label: "Education", href: "https://iruogheneschool.com.ng" },
  { title: "Iruoghene School Management", description: "Digital school administration and management system.", label: "Education · Management", href: "https://management.iruogheneschool.com.ng" },
  { title: "IBUS Technology", description: "Business website and digital technology services showcase.", label: "Business Website", href: "https://ibustechnology.com.ng" },
  { title: "NeoTech Gadgets", description: "Online electronics and gadgets storefront.", label: "E-commerce · Electronics", href: "https://neotechgadgets.com.ng" },
  { title: "FastBuy Electronics", description: "Electronics and gadget shopping storefront.", label: "E-commerce · Electronics", href: "https://fastbuyelectronics-mainproject.vercel.app" },
  { title: "Drozy Beauty & Hair", description: "Beauty and hair retail website.", label: "E-commerce · Beauty", href: "https://drozy-beautyhair.vercel.app" },
  { title: "CarDepot Ultimate Autos", description: "Automotive website and vehicle listings.", label: "Automotive", href: "https://cardepot-ultimateautos.vercel.app" },
];

export default function PortfolioPage() {
  return <CorporatePage
    eyebrow="Our work · Live projects"
    title="Real projects. Live websites. Digital experiences built to work."
    intro="Explore a selection of websites and business platforms delivered by Visibyl Technologies across commerce, automotive, education and business services. Open each live project to see it in action."
    cards={projects.map((project) => ({ ...project }))}
    cta="Build your project with us"
    ctaText="Need a website, online store or custom business system? Tell us what you want to achieve and our team will help you plan the right solution."
  />;
}
