// ============================================================================
// VINAYAKA MOTORS — MASTER SITE CONFIGURATION
// ============================================================================
// All constants, content, and feature toggles live here.
// Set any `enabled` boolean to false to hide that section/feature.
// ============================================================================

export const siteConfig = {
  // ─────────────────────────────────────────────────────────────────────────
  // BUSINESS INFO
  // ─────────────────────────────────────────────────────────────────────────
  business: {
    name: "Vinayaka Motors",
    tagline: "Chintamani's Trusted Two-Wheeler Destination",
    description:
      "Premium 2-wheeler showroom with state-of-the-art service center in Chintamani, Karnataka.",
    foundedYear: 2000,
    address: {
      line1: "Vinayaka Motors",
      line2: "Chintamani, Chikkaballapur District",
      line3: "Karnataka 563125",
      landmark: "Near Chintamani Govt. Bus Depot",
    },
    phone: ["+91 98765 43210", "+91 98765 43211"],
    whatsapp: {
      number: "919876543210",
      defaultMessage: "Hi Vinayaka Motors! I would like to know more.",
    },
    email: "info@vinayakamotors.in",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3881.3551119583717!2d78.04793839999999!3d13.3903242!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb2045eacd5354b%3A0xc70d97e800e54c0!2sVinayaka%20Motors!5e0!3m2!1sen!2sin!4v1787214568947!5m2!1sen!2sin",
    mapsSearchQuery: "Vinayaka+Motors+Chintamani+Karnataka",
    workingHours: [
      { day: "Monday - Saturday", time: "9:00 AM - 7:00 PM", highlight: false },
      { day: "Sunday", time: "10:00 AM - 2:00 PM", highlight: false },
      { day: "Public Holidays", time: "Closed", highlight: true },
    ],
    socialLinks: {
      instagram: "",
      facebook: "",
      youtube: "",
    },
    // Single source of truth for all business metrics/stats
    stats: {
      yearsInBusiness: "25+",
      bikesSold: "10,000+",
      happyServiceCustomers: "10,000+",
      serviceBays: "4+",
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  // SEO & METADATA
  // ─────────────────────────────────────────────────────────────────────────
  seo: {
    title: "Vinayaka Motors - Chintamani's Trusted Two-Wheeler Destination",
    description:
      "Premium 2-wheeler showroom in Chintamani, Karnataka. Explore bikes, scooters, book service appointments, and get the best deals with easy EMI options.",
    keywords: [
      "bike showroom Chintamani",
      "two wheeler service Chintamani",
      "Vinayaka Motors",
      "bike dealer Karnataka",
      "motorcycle service center",
      "scooter showroom Chikkaballapur",
    ],
    ogImage: "/og-image.png",
    locale: "en_IN",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // GLOBAL FEATURES (enable/disable site-wide)
  // ─────────────────────────────────────────────────────────────────────────
  features: {
    whatsappFloatingButton: true,
    mobileBottomBar: true,
    navbar: true,
    footer: true,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NAVIGATION
  // ─────────────────────────────────────────────────────────────────────────
  navigation: {
    links: [
      { href: "/", label: "Home", enabled: true },
      { href: "/about", label: "About Us", enabled: true },
      { href: "/bikes", label: "Bikes", enabled: true },
      { href: "/service", label: "Service", enabled: true },
      // { href: "/contact", label: "Contact", enabled: true },
    ],
    ctaButton: {
      enabled: true,
      label: "Contact Us",
      href: "/contact",
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  // HOMEPAGE
  // ─────────────────────────────────────────────────────────────────────────
  pages: {
    home: {
      hero: {
        enabled: true,
        headline: "Chintamani's Trusted",
        headlineAccent: "Two-Wheeler Destination",
        subtitle:
          "Experience the thrill of the ride with our premium selection of motorcycles and scooters. Serving the community with excellence, trust, and passion since {{yearsInBusiness}} years.",
        primaryCta: { label: "Sales", href: "/bikes", enabled: true },
        secondaryCta: { label: "Service", href: "/service", enabled: false },
        backgroundImage:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuD0lFdMzoJ6GtN38MFYdnI-hNVJjB0oBYv-dKg3wHXLLQSsID7g_mXXem1dcrniL-qZeThIyg2ebgIAhPrKabyDB1rtKlwwRNCksAL6b9SByhGMGh64RXZHTbawPnG93y3q4PmZLAZzNDt7Q0ACKGvuNntlN-khq-nV8zNlk7slFeMrj0k0CzNrSjnTxa48b13jqOTUrwK7hcurHiQh3IOLKVyKIXp8m0Zx1LTYcY25vQ3HLw_0CvVKZA",
      },
      trustBar: {
        enabled: true,
        items: [
          { icon: "verified", statsKey: "yearsInBusiness", label: "Serving Chintamani" },
          { icon: "two_wheeler", statsKey: "bikesSold", label: "Bikes Sold" },
          { icon: "build", statsKey: "happyServiceCustomers", label: "Happy Service Customers" },
        ],
      },
      featuredBikes: {
        enabled: false,
        heading: "Featured Models",
        subtitle: "Discover our most popular two-wheelers tailored for your lifestyle.",
        viewAllLabel: "View All",
        viewAllHref: "/bikes",
      },
      serviceCta: {
        enabled: true,
        headline: "Precision Engineering, Expert Care.",
        subtitle:
          "Keep your machine running at peak performance with our certified technicians and genuine parts. Book your service today.",
        ctaLabel: "Explore Service",
        ctaHref: "/service",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBS9MtfRR-KdSjRgUZKWzFYemp5IZ217ID0VmtlSfdZoQbPb9esiOIKhj1ubud7D8P-O3KlnvkUKoSqntaURN8RGBl9D7h7O1344_EOBKI2UIi1dEQd2KHXouYKC6okJ4BP1Dv1Z0znksaa4HNrt-r0ccs8DyEUfpC2TUU78DurWLJE_NUFZh53Q4EiqQst1u-4LSPD2ALXksjNh3hbBzPlMfN2H_5vsLhYM1cL4YKKdBLYhnLp_nmakA",
      },
      whyChooseUs: {
        enabled: true,
        heading: "Why Choose Vinayaka Motors?",
        items: [
          { icon: "verified", title: "Genuine Parts", desc: "100% OEM authenticated components" },
          { icon: "engineering", title: "Expert Techs", desc: "Factory-trained specialists" },
          { icon: "precision_manufacturing", title: "Modern Bays", desc: "State-of-the-art diagnostics" },
          { icon: "speed", title: "Fast Turnaround", desc: "Back on the road quicker" },
        ],
      },
    },

    // ───────────────────────────────────────────────────────────────────────
    // BIKES PAGE
    // ───────────────────────────────────────────────────────────────────────
    bikes: {
      enabled: true,
      heading: "Our Bikes",
      subtitle:
        "Explore our complete inventory of motorcycles and scooters. Flexible EMI options available on all models.",
      filterBar: {
        enabled: true,
        filters: [
          { label: "All", value: "all" },
          { label: "Motorcycles", value: "motorcycle" },
          { label: "Scooters", value: "scooter" },
          { label: "Hero", value: "hero" },
          { label: "Honda", value: "honda" },
          { label: "Bajaj", value: "bajaj" },
          { label: "TVS", value: "tvs" },
        ],
      },
    },

    // ───────────────────────────────────────────────────────────────────────
    // SERVICE PAGE
    // ───────────────────────────────────────────────────────────────────────
    service: {
      enabled: true,
      hero: {
        enabled: true,
        headline: "Precision Engineering,\nExpert Care.",
        subtitle:
          "Keep your machine running at peak performance with our certified technicians and genuine parts. Book your service today and experience the Vinayaka difference.",
        ctaLabel: "Book a Service",
        ctaHref: "#book-service",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBS9MtfRR-KdSjRgUZKWzFYemp5IZ217ID0VmtlSfdZoQbPb9esiOIKhj1ubud7D8P-O3KlnvkUKoSqntaURN8RGBl9D7h7O1344_EOBKI2UIi1dEQd2KHXouYKC6okJ4BP1Dv1Z0znksaa4HNrt-r0ccs8DyEUfpC2TUU78DurWLJE_NUFZh53Q4EiqQst1u-4LSPD2ALXksjNh3hbBzPlMfN2H_5vsLhYM1cL4YKKdBLYhnLp_nmakA",
      },
      packages: {
        enabled: true,
        heading: "Service Packages",
        subtitle:
          "Tailored maintenance plans to suit every rider's needs, ensuring longevity and reliability on the road.",
      },
      bookingForm: {
        enabled: false,
        heading: "Book Your Service",
        subtitle:
          "Fill out the form below and our service advisor will contact you to confirm your appointment.",
        packageOptions: [
          { value: "basic", label: "Basic (Oil change, wash)" },
          { value: "standard", label: "Standard (Full tune-up)" },
          { value: "premium", label: "Premium (Engine check, detailing)" },
          { value: "other", label: "General Checkup / Other" },
        ],
      },
    },

    // ───────────────────────────────────────────────────────────────────────
    // CONTACT PAGE
    // ───────────────────────────────────────────────────────────────────────
    contact: {
      enabled: true,
      hero: {
        enabled: true,
        headline: "Get in Touch with Our Experts",
        subtitle:
          "Visit our premium showroom in Chintamani for test rides, expert service, and personalized consultation for your next vehicle purchase.",
      },
      map: {
        enabled: true,
      },
      directions: {
        enabled: true,
        heading: "How to Reach Us",
        routes: [
          {
            from: "From Bangalore Road",
            instructions:
              "Continue straight on the Chintamani - Bangalore Road. We are located on the left side, 500 meters after the main bus stand intersection.",
          },
          // {
          //   from: "From Railway Station",
          //   instructions:
          //     "Take a right from the station exit onto Station Road. Drive for 2km and merge onto the main highway heading towards the Bus Stand.",
          // },
        ],
      },
      contactInfo: { enabled: true },
      whatsappCta: { enabled: true },
      workingHours: { enabled: true },
    },

    // ───────────────────────────────────────────────────────────────────────
    // ABOUT PAGE
    // ───────────────────────────────────────────────────────────────────────
    about: {
      enabled: true,
      hero: {
        enabled: true,
        headline: "About Vinayaka Motors",
        subtitle:
          "Chintamani's trusted two-wheeler destination for over {{yearsInBusiness}} years. We believe in building lasting relationships with our customers through honest dealing, expert service, and genuine care for every rider.",
      },
      story: {
        enabled: true,
        heading: "Our Story",
        paragraphs: [
          "Founded with a vision to bring world-class two-wheeler experiences to Chintamani and surrounding areas, Vinayaka Motors has grown from a small showroom to the region's most trusted automotive destination.",
          "Named after Lord Vinayaka (Ganesha) — the remover of obstacles and the deity of new beginnings — our showroom embodies the values of trust, prosperity, and auspicious starts for every customer's journey on two wheels.",
          "Over the years, we've served thousands of families across Chintamani, Chikkaballapur, Sidlaghatta, and neighboring towns. Whether it's a farmer buying his first commuter bike or a young professional upgrading to a sport model — we treat every customer with the same warmth and expertise.",
        ],
        stats: [
          { statsKey: "yearsInBusiness", label: "Years in Business", color: "primary" },
          { statsKey: "bikesSold", label: "Bikes Sold", color: "primary" },
          { statsKey: "happyServiceCustomers", label: "Services Done", color: "secondary" },
          { statsKey: "serviceBays", label: "Service Bays", color: "secondary" },
        ],
      },
      values: {
        enabled: true,
        heading: "What We Stand For",
        items: [
          {
            icon: "handshake",
            title: "Trust & Transparency",
            desc: "No hidden charges, no pressure tactics. We give you honest advice and fair pricing — always.",
          },
          {
            icon: "workspace_premium",
            title: "Quality First",
            desc: "From genuine OEM parts to factory-trained technicians, we never compromise on the quality of our work.",
          },
          {
            icon: "groups",
            title: "Community Focus",
            desc: "We're not just a business — we're part of the Chintamani community. Your success on the road is our success.",
          },
        ],
      },
      vocPartnership: {
        enabled: true,
        heading: "VOC Smart Rider App",
        description:
          "We're proud partners of VOC Automotive — one of India's fastest-growing two-wheeler service networks. Track your service history, get maintenance alerts, book appointments, and earn rewards through the Smart Rider app.",
        ctaLabel: "Download the App",
        ctaHref: "#",
      },
      ctaBanner: {
        enabled: false,
        headline: "Ready to Find Your Perfect Ride?",
        subtitle:
          "Visit our showroom today for a test ride, or reach out to us on WhatsApp for instant assistance.",
        primaryCta: { label: "Explore Bikes", href: "/bikes" },
        secondaryCta: { label: "Contact Us", href: "/contact" },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  // BIKE INVENTORY DATA
  // ─────────────────────────────────────────────────────────────────────────
  inventory: [
    {
      id: 1,
      name: "Honda Activa 6G",
      brand: "Honda",
      type: "Scooter",
      price: "₹77,000",
      emi: "₹2,500/mo",
      mileage: "45 kmpl",
      engine: "110 cc",
      badge: "In Stock",
      featured: true,
      enabled: true,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBb2De35s2_kX9vutE1GnJZIBBmjaZ1pATNtI3jPQ2EZWUNcqcmJq2KuKSCQdnGCv9Bfb3oKVaW3abLgFOnlhqXVC2QDe88Ipw51aUBiPPOzJt3JbVcjXS9F0LTeUzD5u90RnEweXlFua2gmGud_YT2_njbXS3vr98P7DPk6E0XqMh7z_nQpaqSauGGKpd-8dx4AToX3Tf8Evkn78TOAVqMzmJ8UPMDrmKyokg8vztkomN3kGY-aVm3zw",
    },
    {
      id: 2,
      name: "Bajaj Pulsar 150",
      brand: "Bajaj",
      type: "Motorcycle",
      price: "₹1,10,000",
      emi: "₹3,800/mo",
      mileage: "47 kmpl",
      engine: "149 cc",
      badge: "Best Seller",
      featured: true,
      enabled: true,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCGEnK-rSvWdE7gk4g3eeZBsaeUsLDzibW-GGINgagP8dC2UaXVsJUeKIn1MVKOqOj8wY5GuqJ93CgEpVvxORe1QAuVqQLS-WlejKxGL9E2vGa67wjwBe9UEd6QJftGI_xGmbT9lSl1TmlvIzZEo6Jnyi9jWeV7dJqMqUSDHf-eND846lDNB1oEqzyZMDRf8m1vrRC8cxdxvxa5ODAoEGc_pFNJ9jVM19e1rrFfjeKtsyZ5jfPMA4fe9Q",
    },
    {
      id: 3,
      name: "Hero Splendor Plus",
      brand: "Hero",
      type: "Motorcycle",
      price: "₹73,000",
      emi: "₹2,100/mo",
      mileage: "60 kmpl",
      engine: "97 cc",
      badge: "Popular",
      featured: true,
      enabled: true,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC0gOdqCrEsvJcj25KZ3WODLP0s_WI8oh7lZgw1smYHcPb7ujFsc4GrbBg3ttLu8gpiwOmI0X8SYX2LEUyWdtVBlN7fmWXAClJTRqlDBkgBgWhpo3w4A5QM6X_O8GbtCykLE74A8t1Y6COjaqMtI8UrVTI8BpVp4DxpbPAOS-C0ByiGJboEDP3D888aCw9SsatsZPAXfwZbohu3T8mheRubdqJbQ9NPjcmkkCWgxmrKXTTUTYQ20P6Txg",
    },
    {
      id: 4,
      name: "TVS Jupiter 125",
      brand: "TVS",
      type: "Scooter",
      price: "₹82,500",
      emi: "₹2,700/mo",
      mileage: "52 kmpl",
      engine: "124 cc",
      badge: "New Arrival",
      featured: false,
      enabled: true,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBngFZPlqvtSh3Do5r8PR4FvzjHlNDY5e6Vwe9hLAOqAEh5EOvQZP8eL-ur_OFqmV8IJZC7rerf_2Ef6qQzZleYn6pz6X_iUwJTdXY5LfwwsJDJLNvFgRk1G0G9E_p7KGC7_3uW_JaOgOyPblTbiJqrhcAzBslRWk-UwUfVd96YzbYv4DWI1iOLF4fD9oPyBuuz1O_GDlmbulArVFvDwe9hfnnbeMn_PNokCa2pACwcI3T4r1J3zA8uRw",
    },
    {
      id: 5,
      name: "Bajaj Pulsar NS200",
      brand: "Bajaj",
      type: "Motorcycle",
      price: "₹1,45,000",
      emi: "₹4,500/mo",
      mileage: "35 kmpl",
      engine: "199 cc",
      badge: "Sport",
      featured: false,
      enabled: true,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBXapRY101PX2ZuTPClrNcPRlqXlTkZNYr1YASk_5FOGXSC3VdsCpcFZ_CPLWEua3kWbzIHeA69MsJJWRW3t2HQduzdH9ie7Rlm7_jUEC_m1lI3QzZx4_i3KxRjEzOxeafaP3pajFCLe_IQTxkch_Dxhgs9f-Jnd9LpLOLLA4nALTUN07R9w3fws_0qySZdyOirlcxeeWn4AlK6iZ9KQb1105xJHsGMfUydoNL8E222pTjh9GacJuKCbQ",
    },
    {
      id: 6,
      name: "Hero HF Deluxe",
      brand: "Hero",
      type: "Motorcycle",
      price: "₹63,000",
      emi: "₹1,900/mo",
      mileage: "65 kmpl",
      engine: "97 cc",
      badge: "Budget Pick",
      featured: false,
      enabled: true,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDXAAHgc1lhlZiHDFS6TzZFpYeBdZCxdrDK4N8YBemVWcK8KjWL3JwyEg4QtxQiPHLoF3BqLU9zL_qa-tUJ7zCDCmFprdNe5D7uozEunNGZagyoRRVeMPToM7-o9CV6CGkDU-Ao8-Ss7tgB0w9jXjnFFzT5LkLs7urG02hN_s09fpnNdYI2xu05vtkHGIDWeTlKqrcIoCvzY6pdpEzRdha7Vfyw_hbE60rmuJ452TCXUkwnwSqu4fLh1g",
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  // SERVICE PACKAGES DATA
  // ─────────────────────────────────────────────────────────────────────────
  servicePackages: [
    {
      id: "basic",
      name: "Basic",
      icon: "oil_barrel",
      description: "Essential care for regular commuters.",
      highlighted: false,
      enabled: true,
      features: [
        "Engine Oil Replacement",
        "Oil Filter Change",
        "Chain Lubrication",
        "Complete Water Wash",
      ],
    },
    {
      id: "standard",
      name: "Standard",
      icon: "build",
      description: "Comprehensive tune-up for optimal performance.",
      highlighted: true,
      enabled: true,
      features: [
        "Everything in Basic",
        "Spark Plug Inspection",
        "Brake Pad Check & Clean",
        "Air Filter Cleaning",
        "Clutch Cable Adjustment",
      ],
    },
    {
      id: "premium",
      name: "Premium",
      icon: "stars",
      description: "Ultimate care and aesthetic restoration.",
      highlighted: false,
      enabled: true,
      features: [
        "Everything in Standard",
        "Engine Diagnostic Check",
        "Full Body Detailing",
        "Teflon Coating",
      ],
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  // FOOTER
  // ─────────────────────────────────────────────────────────────────────────
  footer: {
    quickLinks: {
      enabled: true,
      heading: "Quick Links",
      links: [
        { label: "Bikes", href: "/bikes" },
        { label: "Service", href: "/service" },
        { label: "About Us", href: "/about" },
      ],
    },
    support: {
      enabled: true,
      heading: "Support",
      links: [
        { label: "Contact Us", href: "/contact", external: false, icon: "" },
        { label: "Location", href: "https://maps.app.goo.gl/eomK2FAw93MHJz9A8", external: true, icon: "" },
        { label: "WhatsApp", href: "__whatsapp__", external: true, icon: "chat" },
      ],
    },
    workingHours: {
      enabled: true,
      heading: "Working Hours",
    },
    copyright: {
      enabled: true,
    },
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Get a stat value by key from business.stats
// ─────────────────────────────────────────────────────────────────────────────
export function getStatValue(key: string): string {
  const stats = siteConfig.business.stats as Record<string, string>;
  return stats[key] ?? "";
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Interpolate {{statsKey}} placeholders in text strings
// ─────────────────────────────────────────────────────────────────────────────
export function interpolateStats(text: string): string {
  return text.replace(/\{\{(\w+)\}\}/g, (_, key) => getStatValue(key));
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Build WhatsApp URL from config
// ─────────────────────────────────────────────────────────────────────────────
export function getWhatsAppUrl(customMessage?: string): string {
  const { number, defaultMessage } = siteConfig.business.whatsapp;
  const message = customMessage || defaultMessage;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Get featured bikes from inventory
// ─────────────────────────────────────────────────────────────────────────────
export function getFeaturedBikes() {
  return siteConfig.inventory.filter((bike) => bike.featured && bike.enabled);
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Get all enabled bikes
// ─────────────────────────────────────────────────────────────────────────────
export function getEnabledBikes() {
  return siteConfig.inventory.filter((bike) => bike.enabled);
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Get enabled service packages
// ─────────────────────────────────────────────────────────────────────────────
export function getEnabledServicePackages() {
  return siteConfig.servicePackages.filter((pkg) => pkg.enabled);
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Get enabled nav links
// ─────────────────────────────────────────────────────────────────────────────
export function getEnabledNavLinks() {
  return siteConfig.navigation.links.filter((link) => link.enabled);
}
