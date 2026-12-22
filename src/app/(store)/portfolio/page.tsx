import CorporatePage from "@/components/CorporatePage";

const projects = [
  { title: "VISBUY — E-commerce & BNPL", description: "Multi-merchant shopping platform with product discovery, cart and checkout.", label: "Commerce", href: "https://shop.visibyltechnologies.biz" },
  { title: "Timber Autos", description: "Automotive dealership website and vehicle showcase.", label: "Automotive", href: "https://timberautos.com.ng" },
  { title: "Iruoghene School", description: "School website with a connected school management platform.", label: "Education", href: "https://iruogheneschool.com.ng" },
  { title: "Iruoghene School Management", description: "Digital school administration and management system.", label: "Education · Management", href: "https://hub.visibyltechnologies.biz" },
  { title: "IBUS Technology", description: "Business website and digital technology services showcase.", label: "Business Website", href: "https://ibustechnology.com.ng" },
  { title: "NeoTech Gadgets", description: "Online electronics and gadgets storefront.", label: "E-commerce · Electronics", href: "https://neotechgadgets.com.ng" },
  { title: "King's Carnot Automobile", description: "Automotive services, dealership and vehicle information website.", label: "Automotive", href: "https://kingscarnotautomobile.com" },
  { title: "Smart Choice Electronics", description: "Electronics and consumer technology online store.", label: "E-commerce · Electronics", href: "https://shopsmartchoice.com.ng" },
  { title: "Samsara Choice", description: "Retail shopping website with product browsing and online storefront.", label: "E-commerce · Retail", href: "https://samsarachoice.com" },
  { title: "Thermocool Showroom Abuja", description: "Appliance showroom website and product showcase.", label: "Electronics · Appliances", href: "https://thermocoolshowroomabuja.com" },
  { title: "Roemic Group of Schools", description: "School website for education, admissions and school information.", label: "Education", href: "https://roemicgroupofschool.com.ng" },
  { title: "Luxe Appliances", description: "Home appliance retail website and product catalogue.", label: "E-commerce · Appliances", href: "https://luxeappliances.com.ng" },
  { title: "Fidex Store", description: "Retail e-commerce storefront and product shopping experience.", label: "E-commerce · Retail", href: "https://fidexstore.com.ng" },
  { title: "O. Frank Electronics", description: "Electronics and gadget shopping storefront.", label: "E-commerce · Electronics", href: "https://ofrankelectronics.com.ng" },
  { title: "Ola & Sons B Electronics", description: "Electronics retailer website and product storefront.", label: "E-commerce · Electronics", href: "https://olasandbselectronics.com.ng" },
  { title: "The Electric Plug Store", description: "Online electronics and electrical products store.", label: "E-commerce · Electronics", href: "https://theelectricplug.com" },
  { title: "Somisteam Electronics", description: "Electronics retail website and product catalogue.", label: "E-commerce · Electronics", href: "https://somisteamelectronics.com" },
  { title: "MJ Multiconcept", description: "Retail and business website with product and service information.", label: "Retail · Business", href: "https://mj-multiconcept.com" },
  { title: "Shoplike Vintage", description: "Fashion and vintage retail e-commerce storefront.", label: "E-commerce · Fashion", href: "https://shoplikevintage.com.ng" },
  { title: "P. Kess Fashion World", description: "Fashion retail website and online shopping experience.", label: "E-commerce · Fashion", href: "https://pkessfashionworld.com.ng" },
  { title: "JD Good Hair", description: "Hair and beauty retail website with product showcase.", label: "E-commerce · Beauty", href: "https://jd-goodhair.com.ng" },
  { title: "Solarhive", description: "Solar energy and power solutions website.", label: "Energy · Solar", href: "https://solarhive.com.ng" },
  { title: "Mayjay Electronics", description: "Electronics retail storefront and product catalogue.", label: "E-commerce · Electronics", href: "https://mayjay-electronics.com.ng" },
  { title: "Mac Christar Limited", description: "Corporate website for business services and company information.", label: "Corporate · Business", href: "https://mac-christarlimited.com" },
  { title: "LG Trust Edge", description: "Electronics and technology products storefront.", label: "E-commerce · Electronics", href: "https://lgtrustedge.com.ng" },
  { title: "BZ Energy", description: "Energy business website and solutions showcase.", label: "Energy · Business", href: "https://bzenergy.com.ng" },
];

export default function PortfolioPage() {
  return <CorporatePage
    eyebrow="Our work · Live projects"
    title="Real projects. Live websites. Digital experiences built to work."
    intro="Explore live websites and business platforms delivered by Visibyl Technologies across commerce, automotive, education, energy and business services. Open each project to see it in action."
    cards={projects.map((project) => ({ ...project }))}
    cta="Build your project with us"
    ctaText="Need a website, online store or custom business system? Tell us what you want to achieve and our team will help you plan the right solution."
  />;
}
