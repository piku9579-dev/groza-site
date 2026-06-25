export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductFAQ = {
  question: string;
  answer: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
};

export type ProductDetail = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  overview: string;
  features: string[];
  specifications: ProductSpec[];
  applications: string[];
  gallery: GalleryImage[];
  faq: ProductFAQ[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
};

export const PRODUCT_DETAILS: ProductDetail[] = [
  {
    slug: "high-accuracy-machining",
    title: "High Accuracy Machining",
    tagline: "Micron-level precision for critical components",
    description:
      "Precision CNC machining with tight tolerances, superior surface finish, and reliable repeatability.",
    image: "/high accuracy machining.png.jpeg",
    imageAlt: "CNC high-accuracy machining of a precision metal component",
    overview:
      "GROZA delivers high-accuracy CNC machining services engineered for demanding manufacturing environments. From prototype to production volumes, our processes combine advanced machine tools, rigorous quality control, and application-specific tooling to achieve consistent dimensional accuracy and exceptional surface finishes on complex components.",
    features: [
      "Tight tolerance machining down to ±0.01 mm",
      "Superior surface finish on critical mating surfaces",
      "Multi-axis CNC capability for complex geometries",
      "In-process inspection and documented quality reports",
      "Repeatable production with SPC-ready processes",
      "Material expertise across steels, alloys, and exotics",
    ],
    specifications: [
      { label: "Tolerance Class", value: "±0.01 mm typical" },
      { label: "Surface Finish", value: "Ra 0.4 – 1.6 µm" },
      { label: "Machine Types", value: "CNC milling, turning, boring" },
      { label: "Part Size Range", value: "Small to large format" },
      { label: "Materials", value: "Steel, SS, aluminum, alloys" },
      { label: "Quality System", value: "Documented inspection protocols" },
    ],
    applications: [
      "Aerospace and defense components",
      "Automotive powertrain and chassis parts",
      "Die and mold base machining",
      "Hydraulic and pneumatic valve bodies",
      "Medical and instrumentation hardware",
      "Energy sector turbine and pump components",
    ],
    gallery: [
      {
        src: "/high accuracy machining.png.jpeg",
        alt: "CNC spindle machining a precision impeller",
        caption: "Multi-axis CNC finishing",
      },
      {
        src: "/high accuracy machining.png.jpeg",
        alt: "Close-up of high-accuracy metal cutting",
        caption: "Precision bore and surface control",
      },
      {
        src: "/high accuracy machining.png.jpeg",
        alt: "Industrial CNC machining environment",
        caption: "Production-grade accuracy",
      },
    ],
    faq: [
      {
        question: "What tolerances can GROZA hold consistently?",
        answer:
          "We routinely achieve ±0.01 mm on critical features with documented inspection. Tighter tolerances are evaluated per drawing and application.",
      },
      {
        question: "Do you support prototype and production volumes?",
        answer:
          "Yes. We support single-piece prototypes through repeat production runs with process documentation for scale-up.",
      },
      {
        question: "Which materials do you machine?",
        answer:
          "We machine carbon and alloy steels, stainless steel, aluminum, cast iron, and select specialty alloys. Contact us for exotic material requirements.",
      },
      {
        question: "Can you provide inspection reports?",
        answer:
          "Yes. Dimensional inspection reports and material traceability documentation are available on request.",
      },
    ],
    seo: {
      title: "High Accuracy Machining | GROZA Precision Manufacturing",
      description:
        "GROZA high-accuracy CNC machining with tight tolerances, superior surface finish, and reliable repeatability for aerospace, automotive, and industrial applications.",
      keywords: [
        "high accuracy machining",
        "precision CNC machining",
        "tight tolerance manufacturing",
        "GROZA machining",
      ],
    },
  },
  {
    slug: "boring-bars",
    title: "Boring Bars",
    tagline: "Engineered for precision internal machining",
    description:
      "High-performance boring bars designed for precision internal machining and excellent dimensional control.",
    image: "/boring bar.png.jpeg",
    imageAlt: "GROZA premium boring bars and tool holders",
    overview:
      "GROZA boring bars are built for stable, accurate internal machining across CNC lathes and machining centers. Our carbide and steel boring bar systems deliver rigidity, fine adjustment capability, and long tool life — helping manufacturers achieve consistent bore diameter, roundness, and surface quality in production environments.",
    features: [
      "Rigid construction for minimal deflection",
      "Fine-adjustment heads for bore size control",
      "Carbide and coated insert compatibility",
      "Modular shank and holder configurations",
      "Optimized geometry for chip evacuation",
      "Application-specific custom designs available",
    ],
    specifications: [
      { label: "Bar Types", value: "Solid, damped, modular" },
      { label: "Shank Standards", value: "ISO / custom interfaces" },
      { label: "Bore Range", value: "Application-specific" },
      { label: "Insert Systems", value: "Carbide, CBN, coated" },
      { label: "Material", value: "Tool steel, carbide, alloy" },
      { label: "Customization", value: "Special lengths and heads" },
    ],
    applications: [
      "Engine block and cylinder boring",
      "Hydraulic cylinder internal finishing",
      "Gearbox and transmission housings",
      "Mold and die cavity machining",
      "Heavy equipment bearing bores",
      "General turning and boring operations",
    ],
    gallery: [
      {
        src: "/boring bar.png.jpeg",
        alt: "GROZA boring bar tool assembly",
        caption: "Modular boring bar system",
      },
      {
        src: "/boring bar.png.jpeg",
        alt: "Carbide insert boring bar close-up",
        caption: "Precision insert geometry",
      },
      {
        src: "/boring bar.png.jpeg",
        alt: "Industrial boring bars on work surface",
        caption: "Production-ready tooling",
      },
    ],
    faq: [
      {
        question: "Can GROZA design boring bars for my specific machine?",
        answer:
          "Yes. We engineer custom shank interfaces, lengths, and head configurations to match your machine spindle and part geometry.",
      },
      {
        question: "What is the advantage of modular boring bars?",
        answer:
          "Modular systems reduce inventory cost and allow quick reconfiguration for different bore sizes and overhang lengths.",
      },
      {
        question: "Do you supply replacement inserts and spare parts?",
        answer:
          "Yes. We support ongoing production with insert recommendations and replacement components.",
      },
      {
        question: "How do I select the right boring bar for deep bores?",
        answer:
          "Share your bore depth, diameter, material, and machine details. Our engineers will recommend standard or anti-vibration solutions.",
      },
    ],
    seo: {
      title: "Boring Bars | GROZA Precision Tooling",
      description:
        "High-performance GROZA boring bars for precision internal machining, fine bore control, and long tool life in CNC production.",
      keywords: [
        "boring bars",
        "CNC boring tools",
        "internal machining",
        "GROZA boring bars",
      ],
    },
  },
  {
    slug: "anti-vibration-boring-bars",
    title: "Anti-Vibration Boring Bars",
    tagline: "Stable machining at extended overhangs",
    description:
      "Advanced damped boring bars for long overhang machining with reduced chatter and improved tool life.",
    image: "/anti-vibration boring bars.png.jpeg",
    imageAlt: "GROZA anti-vibration boring bar for deep bore machining",
    overview:
      "When standard boring bars chatter at long overhangs, GROZA anti-vibration boring bars restore process stability. Our damped bar technology absorbs vibration at the cutting edge, enabling higher metal removal rates, better surface finish, and longer tool life on deep internal features that conventional bars cannot reliably machine.",
    features: [
      "Internal damping for chatter suppression",
      "Extended overhang capability without sacrificing finish",
      "Improved roundness and bore straightness",
      "Higher cutting parameters in deep bores",
      "Reduced scrap and rework from vibration marks",
      "Custom damped systems for critical applications",
    ],
    specifications: [
      { label: "Technology", value: "Internal mass damper system" },
      { label: "Overhang Ratio", value: "Application-optimized" },
      { label: "Damping Adjustment", value: "Factory tuned / field service" },
      { label: "Compatibility", value: "CNC lathe and mill-turn" },
      { label: "Insert Support", value: "Standard and special geometries" },
      { label: "Service", value: "Re-tuning and maintenance available" },
    ],
    applications: [
      "Deep bore machining in large castings",
      "Long overhang internal turning",
      "Thin-wall component boring",
      "Aerospace structural bores",
      "Oil and gas valve bodies",
      "Heavy engineering cylinder machining",
    ],
    gallery: [
      {
        src: "/anti-vibration boring bars.png.jpeg",
        alt: "Anti-vibration boring bar in machining setup",
        caption: "Damped bar deep bore operation",
      },
      {
        src: "/anti-vibration boring bars.png.jpeg",
        alt: "GROZA anti-vibration tooling detail",
        caption: "Vibration-damped construction",
      },
      {
        src: "/anti-vibration boring bars.png.jpeg",
        alt: "Industrial anti-vibration boring system",
        caption: "Stable long-reach machining",
      },
    ],
    faq: [
      {
        question: "When should I use an anti-vibration boring bar?",
        answer:
          "Use damped bars when overhang exceeds stable limits for solid bars — typically when chatter, poor finish, or taper appears in deep bores.",
      },
      {
        question: "Can existing boring operations be upgraded to damped bars?",
        answer:
          "In most cases, yes. We evaluate your current setup and recommend a drop-in or custom damped solution.",
      },
      {
        question: "How is the damper tuned?",
        answer:
          "Dampers are tuned for your speed range and overhang. Field re-tuning is available when process parameters change significantly.",
      },
      {
        question: "What improvement can I expect in surface finish?",
        answer:
          "Customers typically see significantly reduced chatter marks and improved Ra values, enabling fewer finishing passes.",
      },
    ],
    seo: {
      title: "Anti-Vibration Boring Bars | GROZA Damped Tooling",
      description:
        "GROZA anti-vibration boring bars reduce chatter on long overhangs, improve surface finish, and extend tool life in deep bore machining.",
      keywords: [
        "anti-vibration boring bars",
        "damped boring bars",
        "chatter-free machining",
        "GROZA tooling",
      ],
    },
  },
  {
    slug: "custom-fixtures",
    title: "Custom Fixtures",
    tagline: "Repeatable workholding for production efficiency",
    description:
      "Precision-engineered fixtures for enhanced productivity, repeatability, and process stability.",
    image: "/custom fixtures.png.jpeg",
    imageAlt: "GROZA custom machining fixture on CNC table",
    overview:
      "GROZA designs and builds custom fixtures that transform inconsistent manual setups into repeatable, high-throughput production processes. From hydraulic and pneumatic clamping systems to modular nest fixtures, our workholding solutions are engineered for your part geometry, machine interface, and quality requirements.",
    features: [
      "Application-specific fixture design",
      "Hydraulic, pneumatic, and manual clamping",
      "Quick-change and modular nest systems",
      "Designed for CNC mill, lathe, and VMC setups",
      "Reduced setup time and operator variation",
      "Integration with automation and robotics",
    ],
    specifications: [
      { label: "Fixture Types", value: "Nest, tombstone, hydraulic" },
      { label: "Clamping Force", value: "Application-calculated" },
      { label: "Materials", value: "Tool steel, aluminum, composites" },
      { label: "Machine Interface", value: "T-slot, zero-point, custom" },
      { label: "Repeatability", value: "Production-grade locating" },
      { label: "Documentation", value: "Setup sheets and drawings" },
    ],
    applications: [
      "High-volume automotive component fixturing",
      "Multi-part nest machining on VMC",
      "Welding and assembly alignment fixtures",
      "Inspection and CMM holding fixtures",
      "Robotic load/unload integration",
      "Prototype to production fixture programs",
    ],
    gallery: [
      {
        src: "/custom fixtures.png.jpeg",
        alt: "Custom CNC machining fixture",
        caption: "Production nest fixture",
      },
      {
        src: "/custom fixtures.png.jpeg",
        alt: "Precision workholding on machine table",
        caption: "Repeatable part locating",
      },
      {
        src: "/custom fixtures.png.jpeg",
        alt: "Industrial custom fixture system",
        caption: "Engineered for throughput",
      },
    ],
    faq: [
      {
        question: "Do you design fixtures from part drawings only?",
        answer:
          "Yes. We can design from CAD, drawings, or physical parts. Machine details and production volume help us optimize the design.",
      },
      {
        question: "Can fixtures be designed for robotic loading?",
        answer:
          "Absolutely. We design datum surfaces, clearance, and grip interfaces compatible with robot end-effectors and vision systems.",
      },
      {
        question: "What is the typical lead time for a custom fixture?",
        answer:
          "Lead time depends on complexity. Share your timeline and we will provide a project schedule with design approval milestones.",
      },
      {
        question: "Do you offer fixture rebuild and modification services?",
        answer:
          "Yes. We modify existing fixtures for new part revisions and rebuild worn clamping elements.",
      },
    ],
    seo: {
      title: "Custom Fixtures | GROZA Workholding Solutions",
      description:
        "Precision custom fixtures from GROZA for CNC machining — improved repeatability, faster setups, and production-ready workholding.",
      keywords: [
        "custom fixtures",
        "CNC workholding",
        "machining fixtures",
        "GROZA fixtures",
      ],
    },
  },
  {
    slug: "industrial-automation",
    title: "Industrial Automation",
    tagline: "Smarter cells. Higher throughput.",
    description:
      "Custom automation systems that improve manufacturing efficiency, consistency, and throughput.",
    image: "/industrial automation.png.jpeg",
    imageAlt: "GROZA industrial automation manufacturing cell",
    overview:
      "GROZA industrial automation solutions connect machining, material handling, and inspection into cohesive production cells. We design and integrate custom automation systems that reduce manual intervention, improve cycle consistency, and scale manufacturing output — from standalone machine tending to fully orchestrated production lines.",
    features: [
      "Custom automation cell design and integration",
      "Machine tending and conveyor systems",
      "PLC and HMI control architecture",
      "Safety-compliant cell layouts",
      "Reduced cycle time and labor dependency",
      "Scalable modules for future expansion",
    ],
    specifications: [
      { label: "System Types", value: "Cells, lines, standalone units" },
      { label: "Control Platform", value: "PLC / industrial PC" },
      { label: "Integration", value: "CNC, robots, conveyors" },
      { label: "Safety Standard", value: "Risk-assessed guarding" },
      { label: "Throughput", value: "Application-specific" },
      { label: "Support", value: "Commissioning and training" },
    ],
    applications: [
      "CNC machine tending automation",
      "Automated part transfer between operations",
      "In-line inspection and sorting",
      "Batch production cell optimization",
      "Lights-out manufacturing programs",
      "Legacy machine modernization",
    ],
    gallery: [
      {
        src: "/industrial automation.png.jpeg",
        alt: "Automated manufacturing cell with CNC machine",
        caption: "Integrated production cell",
      },
      {
        src: "/industrial automation.png.jpeg",
        alt: "Industrial automation control and conveyors",
        caption: "Material flow automation",
      },
      {
        src: "/industrial automation.png.jpeg",
        alt: "Factory automation system overview",
        caption: "End-to-end cell design",
      },
    ],
    faq: [
      {
        question: "Can you automate existing CNC machines?",
        answer:
          "Yes. We integrate with existing machine tools via I/O interfaces, door automation, and compatible load/unload mechanisms.",
      },
      {
        question: "Do you provide full turnkey automation projects?",
        answer:
          "We deliver turnkey cells including mechanical design, controls, safety, commissioning, and operator training.",
      },
      {
        question: "How do you ensure automation safety compliance?",
        answer:
          "Every cell undergoes risk assessment with appropriate guarding, interlocks, and emergency stop architecture.",
      },
      {
        question: "What ROI can automation deliver?",
        answer:
          "ROI varies by application. Most customers see payback through reduced labor, higher uptime, and improved part consistency.",
      },
    ],
    seo: {
      title: "Industrial Automation | GROZA Manufacturing Systems",
      description:
        "Custom industrial automation from GROZA — machine tending, production cells, and integrated systems for higher manufacturing efficiency.",
      keywords: [
        "industrial automation",
        "manufacturing automation",
        "CNC machine tending",
        "GROZA automation",
      ],
    },
  },
  {
    slug: "robotics-solutions",
    title: "Robotics Solutions",
    tagline: "Intelligent automation for modern factories",
    description:
      "Smart robotic solutions for machine tending, material handling, and automated production lines.",
    image: "/robotic solutions.png.jpeg",
    imageAlt: "GROZA robotic solutions in a manufacturing facility",
    overview:
      "GROZA robotics solutions deploy industrial robot arms for machine tending, palletizing, assembly support, and flexible material handling. We combine robot programming, end-of-arm tooling, vision guidance, and cell integration to create reliable automated workflows that adapt to your production mix and floor layout.",
    features: [
      "Industrial robot integration and programming",
      "Custom end-of-arm tooling (EOAT)",
      "Vision-guided pick and place",
      "Multi-machine tending layouts",
      "Collaborative and industrial robot options",
      "Remote monitoring and cycle optimization",
    ],
    specifications: [
      { label: "Robot Types", value: "6-axis industrial, collaborative" },
      { label: "Payload Range", value: "Application-matched" },
      { label: "Reach", value: "Cell-layout optimized" },
      { label: "Vision", value: "2D/3D part recognition" },
      { label: "EOAT", value: "Custom grippers and adapters" },
      { label: "Cycle Integration", value: "CNC, conveyor, AGV ready" },
    ],
    applications: [
      "CNC lathe and mill robot tending",
      "Automated deburring and finishing cells",
      "Palletizing and depalletizing",
      "Assembly line material handling",
      "Quality inspection robot stations",
      "Flexible multi-part production cells",
    ],
    gallery: [
      {
        src: "/robotic solutions.png.jpeg",
        alt: "Industrial robot arm in manufacturing cell",
        caption: "Machine tending robot",
      },
      {
        src: "/robotic solutions.png.jpeg",
        alt: "Robotic material handling system",
        caption: "Automated part transfer",
      },
      {
        src: "/robotic solutions.png.jpeg",
        alt: "GROZA robotics integration overview",
        caption: "Full cell integration",
      },
    ],
    faq: [
      {
        question: "Which robot brands do you integrate?",
        answer:
          "We work with leading industrial and collaborative robot platforms. The best choice depends on payload, reach, and safety requirements.",
      },
      {
        question: "Can robots handle varying part sizes?",
        answer:
          "Yes. Vision systems and adjustable grippers enable flexible handling across part families with minimal changeover.",
      },
      {
        question: "Do you design custom end-effectors?",
        answer:
          "Yes. We design and manufacture EOAT including pneumatic grippers, vacuum cups, and part-specific nest grippers.",
      },
      {
        question: "How long does a robotics project take?",
        answer:
          "Typical projects span design, build, programming, and commissioning phases. We provide a detailed timeline after scope review.",
      },
    ],
    seo: {
      title: "Robotics Solutions | GROZA Industrial Robotics",
      description:
        "GROZA robotics solutions for machine tending, material handling, and automated production — custom EOAT, vision, and cell integration.",
      keywords: [
        "robotics solutions",
        "industrial robots",
        "machine tending robots",
        "GROZA robotics",
      ],
    },
  },
];

export const PRODUCT_SLUGS = PRODUCT_DETAILS.map((p) => p.slug);

export function getProductBySlug(slug: string): ProductDetail | undefined {
  return PRODUCT_DETAILS.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string, limit = 3): ProductDetail[] {
  const index = PRODUCT_DETAILS.findIndex((p) => p.slug === slug);
  if (index === -1) return PRODUCT_DETAILS.slice(0, limit);

  const related: ProductDetail[] = [];
  for (let i = 1; i <= PRODUCT_DETAILS.length && related.length < limit; i++) {
    const next = PRODUCT_DETAILS[(index + i) % PRODUCT_DETAILS.length];
    related.push(next);
  }
  return related;
}
