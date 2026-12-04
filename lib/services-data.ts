export interface ServiceDivision {
  slug: string;
  tag: string;
  category: string;
  title: string;
  description: string;
  fullOverview: string;
  image: string;
  sectionHref: string;
  standards: string[];
  hoverHighlights: string[];
  allDetails: { title: string; detail: string }[];
  deliverables: string[];
  applications: string[];
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    slug: "boiler-maintenance",
    tag: "01",
    category: "Thermal Systems",
    title: "Boiler Maintenance",
    description:
      "End-to-end industrial boiler diagnostics, pressure-part repair, safety compliance, and thermal efficiency optimization.",
    fullOverview:
      "Rapid fault diagnosis, pressure-part repair, and preventive maintenance for commercial and industrial boiler installations. Our specialists maximize operational uptime, protect OEM warranty validity, and keep thermal systems compliant with statutory safety codes.",
    image: "/images/service-boiler.jpg",
    sectionHref: "/services#boiler-machining",
    standards: ["ISO 9001:2015", "IBR / ASME Code", "OHSAS 18001"],
    hoverHighlights: [
      "Pressure-part diagnostics & tube repair",
      "Hazardous leak & breakdown prevention",
      "Thermal efficiency & combustion tuning",
    ],
    allDetails: [
      {
        title: "Lifespan Extension",
        detail:
          "Extend boiler and pressure-part operational lifespan through scheduled inspection and targeted weld/tube repairs.",
      },
      {
        title: "Safety & Risk Prevention",
        detail:
          "Prevent hazardous failures, steam leaks, and unplanned plant shutdowns with early non-destructive diagnostics.",
      },
      {
        title: "Warranty & Compliance",
        detail:
          "Maintain OEM warranty validity and full regulatory safety compliance across industrial steam installations.",
      },
      {
        title: "Thermal Efficiency",
        detail:
          "Improve heat-transfer performance, fuel efficiency, and long-term plant reliability.",
      },
    ],
    deliverables: [
      "Boiler pressure-part & refractory inspection reports",
      "Safety valve calibration & hydro-test support",
      "Preventive maintenance & shutdown repair execution",
      "Thermal performance & reliability recommendations",
    ],
    applications: [
      "Captive & utility power plant boilers",
      "Process steam & heat-recovery steam generators (HRSG)",
      "Refinery, petrochemical & chemical thermal units",
      "Industrial packaged & water-tube boilers",
    ],
  },
  {
    slug: "gt-st-commissioning",
    tag: "02",
    category: "Pre-Startup & Testing",
    title: "GT / ST Commissioning",
    description:
      "Electrical & BOP function checks, logic sequence verification, VFD/HMI configuration, and safe turbine start-up.",
    fullOverview:
      "Systematic electrical, instrumentation, and balance-of-plant (BOP) verification ensuring safe, fault-free gas and steam turbine synchronization from cold loop checks through controlled load start-up.",
    image: "/images/service-commissioning.jpg",
    sectionHref: "/services#erection-commissioning",
    standards: ["ISO 9001:2015", "OEM Start-Up Protocols", "OHSAS 18001"],
    hoverHighlights: [
      "Panel power-up & BOP function checks",
      "Logic sequence & sensor health verification",
      "VFD/HMI setup, dry cranking & start-up",
    ],
    allDetails: [
      {
        title: "Panel & BOP Function Checks",
        detail:
          "Powering up control panels and verifying all Balance of Plant (BOP) subsystems before mechanical roll.",
      },
      {
        title: "Logic & Loop Verification",
        detail:
          "Full logic command, interlock sequence verification, and field sensor/actuator health checks.",
      },
      {
        title: "VFD, HMI & Fire Integration",
        detail:
          "Liquid fuel VFD panel HMI configuration, protection trip testing, and fire-suppression system integration.",
      },
      {
        title: "Dry Cranking & Unit Start-Up",
        detail:
          "Controlled dry cranking, fuel/lube-oil leak detection, and safe turbine start-up and synchronization validation.",
      },
    ],
    deliverables: [
      "Pre-commissioning & loop-check sign-off sheets",
      "Control logic & interlock verification logs",
      "VFD/HMI parameter backup & trip-test records",
      "Start-up & load-ramp commissioning dossier",
    ],
    applications: [
      "Gas Turbine (GT) & Steam Turbine (ST) power blocks",
      "Combined-cycle & cogeneration plants",
      "Control system retrofits & trip-relay upgrades",
      "Post-overhaul hot commissioning & synchronization",
    ],
  },
  {
    slug: "gt-st-erection",
    tag: "03",
    category: "Field Execution",
    title: "GT / ST Erection",
    description:
      "Precision erection and alignment of Steam and Hydro turbines executed on schedule with certified tooling.",
    fullOverview:
      "Dedicated field engineering teams executing turnkey erection, casing assembly, and laser/precision alignment for Gas, Steam, and Hydro turbines using certified tooling within strict shutdown schedules.",
    image: "/images/service-erection.jpg",
    sectionHref: "/services#erection-commissioning",
    standards: ["ISO 9001:2015", "Laser Alignment", "OHSAS 18001"],
    hoverHighlights: [
      "Steam & Hydro turbine turnkey erection",
      "Casing installation & rotor alignment",
      "Auxiliary piping & certified field tooling",
    ],
    allDetails: [
      {
        title: "Steam Turbine Erection",
        detail:
          "Casing installation, precision rotor alignment, bearing blue-matching, and auxiliary piping executed with strict dimensional reliability.",
      },
      {
        title: "Hydro Turbine Erection",
        detail:
          "Supervised installation and mechanical verification using high-grade precision alignment and leveling instruments.",
      },
      {
        title: "Gas Turbine Field Assembly",
        detail:
          "Skid placement, coupling alignment, exhaust/intake ducting, and balance-of-plant mechanical hookups.",
      },
      {
        title: "Shutdown Schedule Adherence",
        detail:
          "Mobilized multi-discipline erection crews equipped with calibrated torque and rigging tooling for on-time handover.",
      },
    ],
    deliverables: [
      "Precision rotor & coupling alignment reports",
      "Clearance, runout & bolt-torque protocols",
      "Auxiliary piping & mechanical completion records",
      "Turnkey field erection sign-off package",
    ],
    applications: [
      "Greenfield Steam, Gas & Hydro turbine installations",
      "Plant relocation & brownfield unit re-erection",
      "Generator, gearbox & compressor train alignment",
      "Scheduled outage & turnaround mechanical works",
    ],
  },
  {
    slug: "gt-st-overhaul",
    tag: "04",
    category: "Airfoil & Rotor MRO",
    title: "GT / ST Overhaul",
    description:
      "LPC, HPC, HPT & LPT airfoil repair, thermal spray & diffusion coatings, laser cladding, and NDT inspection.",
    fullOverview:
      "Center of excellence for comprehensive repair, advanced protective coating, and life-extension overhaul of Low Pressure Compressor (LPC), High Pressure Compressor (HPC), High Pressure Turbine (HPT), and Low Pressure Turbine (LPT) airfoils.",
    image: "/images/service-overhaul.jpg",
    sectionHref: "/services#overhaul",
    standards: ["AS 9110", "ISO 9001:2015", "OHSAS 18001"],
    hoverHighlights: [
      "LPC, HPC, HPT & LPT airfoil overhaul",
      "Thermal spray, diffusion & EB-PVD coatings",
      "Laser cladding, EDM, TIG & NDT (FPI/X-Ray)",
    ],
    allDetails: [
      {
        title: "Advanced Protective Coatings",
        detail:
          "Cathodic Arc Coating, Diffusion Coating, Thermal Spray Coating, and Electron-Beam Physical Vapour Deposition (EB-PVD).",
      },
      {
        title: "Precision Repair & Cladding",
        detail:
          "Laser Cladding & Laser Drilling, Tungsten Inert Gas (TIG) Welding, Electrical Discharge Machining (EDM), and CBN Electroplating.",
      },
      {
        title: "Metallurgy & Heat Treatment",
        detail:
          "Chemical cleaning & coating stripping, vacuum heat treatment, and complete metallurgical analysis.",
      },
      {
        title: "Certified NDT Inspection",
        detail:
          "Fluorescent Penetrant Inspection (FPI), X-Ray radiography, and Ultrasonic testing for zero-defect return-to-service.",
      },
    ],
    deliverables: [
      "Incoming & outgoing dimensional/NDT reports",
      "Coating thickness & metallurgical test certificates",
      "Moment-weight & rotor balancing documentation",
      "AS 9110 / ISO 9001:2015 overhaul release certificate",
    ],
    applications: [
      "Heavy-duty & aeroderivative gas turbine hot-gas-path parts",
      "Steam turbine rotor blades, diaphragms & nozzles",
      "LPC / HPC compressor airfoils & stator vanes",
      "Marine & offshore propulsion turbine components",
    ],
  },
  {
    slug: "precision-cnc-machining",
    tag: "05",
    category: "Workshop Fabrication",
    title: "Precision CNC Machining",
    description:
      "3-Axis, 4-Axis & 5-Axis CNC turning, milling, grinding, and CMM-verified tight-tolerance component fabrication.",
    fullOverview:
      "Computer Numerical Controlled (CNC) turning, milling, and grinding transforming raw industrial superalloys, stainless steels, and specialty metals into exact-fit critical turbine, valve, and rotating equipment spare parts.",
    image: "/images/service-cnc.jpg",
    sectionHref: "/services#boiler-machining",
    standards: ["ISO 9001:2015", "CMM Metrology", "3/4/5-Axis CNC"],
    hoverHighlights: [
      "3-Axis, 4-Axis & 5-Axis CNC milling/turning",
      "Tight-tolerance turbine & valve parts",
      "CMM metrology verification on every batch",
    ],
    allDetails: [
      {
        title: "Multi-Axis CNC Machining",
        detail:
          "High-accuracy 3-Axis, 4-Axis & 5-Axis CNC turning, milling, and precision cylindrical/surface grinding.",
      },
      {
        title: "Tight-Tolerance Repeatability",
        detail:
          "Consistent batch repeatability for critical turbine hardware, bushings, shafts, nozzles, and valve trim components.",
      },
      {
        title: "CMM Inspection Commitment",
        detail:
          "Every critical component is verified on our Coordinate Measuring Machine (CMM) for exact dimensional conformance.",
      },
      {
        title: "Reverse Engineering & Alloys",
        detail:
          "Fabrication from OEM drawings or sample parts across stainless steel, Inconel, titanium, and bronze alloys.",
      },
    ],
    deliverables: [
      "Full CMM dimensional inspection report",
      "Material test certificates (MTC / PMI)",
      "Surface finish & hardness test verification",
      "Export-grade protective packaging & traceability",
    ],
    applications: [
      "Custom turbine fasteners, studs, sleeves & sealing rings",
      "Control valve stems, seats, cages & actuator linkages",
      "Pump shafts, impellers & wear rings",
      "Reverse-engineered obsolete OEM spare parts",
    ],
  },
  {
    slug: "aviation-spare-parts",
    tag: "06",
    category: "Aviation MRO Supply",
    title: "Aviation Spare Parts",
    description:
      "DGCA, EASA & FAA compliant airframe, engine, APU, avionics, rotables, and 24/7 AOG logistics support.",
    fullOverview:
      "Reliable sourcing, stocking, and global delivery of certified OEM and approved aftermarket aircraft parts with full traceability for commercial, business, and rotary fleets—backed by 24/7 AOG rapid dispatch.",
    image: "/images/industries/sector-03-aerospace.jpg",
    sectionHref: "/services#aviation-spare",
    standards: ["DGCA", "EASA Form 1", "FAA 8130-3"],
    hoverHighlights: [
      "Airframe, Engine, APU & Avionics supply",
      "Rotables exchange, loan & repair management",
      "24/7 AOG dispatch & customs logistics",
    ],
    allDetails: [
      {
        title: "Airframe Parts",
        detail:
          "Structural components, landing gear items, flight controls & cabin hardware.",
      },
      {
        title: "Engine & APU Parts",
        detail:
          "LRUs, accessories, filters, seals & overhaul-related components.",
      },
      {
        title: "Avionics & Electrical",
        detail:
          "Instruments, sensors, wiring, lighting & cockpit systems.",
      },
      {
        title: "Rotables & Repair Management",
        detail:
          "Exchange, loan & repair coordination for key fleet components.",
      },
      {
        title: "Consumables & Chemicals",
        detail:
          "Fasteners, seals, lubricants, paints & approved maintenance materials.",
      },
      {
        title: "Inventory & AOG Logistics",
        detail:
          "24/7 AOG dispatch, forecasting, safety stock & export/customs coordination.",
      },
    ],
    deliverables: [
      "FAA 8130-3 / EASA Form 1 / DGCA release tags",
      "Full OEM / ATA Spec 106 trace documentation",
      "24/7 AOG priority air-freight & customs clearance",
      "Rotable exchange & repair-cycle tracking",
    ],
    applications: [
      "Commercial narrow-body & wide-body aircraft fleets",
      "Business jets & regional turboprop operators",
      "Rotary-wing / helicopter MRO support",
      "24/7 Aircraft-On-Ground (AOG) urgent recovery",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDivision | undefined {
  return SERVICE_DIVISIONS.find((service) => service.slug === slug);
}
