export interface SubCategoryItem {
  id: string;
  name: string;
  count: number;
  summary: string;
}

export interface ProductCategory {
  id: string;
  index: string;
  name: string;
  summary: string;
  coverImage: string;
  subcategories: SubCategoryItem[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "automation-control",
    index: "01",
    name: "Automation & Control Systems",
    summary:
      "PLCs, DCS/ESD cards, HMIs, and turbine supervisory hardware for continuous plant operations.",
    coverImage: "/images/catalog/plc-1.jpg",
    subcategories: [
      {
        id: "plcs",
        name: "PLCs",
        count: 5593,
        summary: "ControlLogix, CompactLogix, S7, Modicon & CPU processor racks.",
      },
      {
        id: "dcs-systems",
        name: "DCS Systems (800xA / Mark VI)",
        count: 2134,
        summary: "ABB 800xA, GE Mark V/VI Speedtronic, Foxboro & Procontrol cards.",
      },
      {
        id: "io-comm-modules",
        name: "I/O & Comm Modules",
        count: 3191,
        summary: "Analog/digital I/O boards, Fieldbus, Profibus & network gateways.",
      },
      {
        id: "control-retrofits",
        name: "Control Retrofits & Panels",
        count: 796,
        summary: "SCADA upgrades, Woodward controls, marshalling & panel assemblies.",
      },
      {
        id: "esd-safety",
        name: "ESD / Safety Systems",
        count: 1784,
        summary: "Triconex, ICS Triplex, HIMA & SIL-rated shutdown controllers.",
      },
      {
        id: "hmis-terminals",
        name: "HMIs & Terminals",
        count: 2002,
        summary: "Operator panels, PanelView & industrial graphic display terminals.",
      },
    ],
  },
  {
    id: "electrical-drives",
    index: "02",
    name: "Electrical, Drives & Power Systems",
    summary:
      "Variable frequency drives, servo systems, switchgear, circuit protection, and power distribution.",
    coverImage: "/images/catalog/eaton-breaker.jpg",
    subcategories: [
      {
        id: "power-supplies-cables",
        name: "Power Supplies & Cables",
        count: 7230,
        summary: "DIN-rail AC/DC power units, UPS, transformers & industrial cables.",
      },
      {
        id: "electric-motors-generators",
        name: "Electric Motors & Generators",
        count: 652,
        summary: "AC/DC industrial motors, Baldor motors, gensets & AVRs.",
      },
      {
        id: "relays-protection",
        name: "Relays & Protection",
        count: 1559,
        summary: "Digital protection relays, overload relays & solid-state relays.",
      },
      {
        id: "circuit-breakers-fuses",
        name: "Circuit Breakers & Fuses",
        count: 2088,
        summary: "MCCBs, ACBs, MCBs, semiconductor fuses & surge arresters.",
      },
      {
        id: "contactors-switches",
        name: "Contactors & Switches",
        count: 5153,
        summary: "Power contactors, limit switches, selector & pushbuttons.",
      },
      {
        id: "vfds-drives",
        name: "VFDs & Drives",
        count: 1438,
        summary: "Variable frequency AC/DC drives, inverters & soft starters.",
      },
      {
        id: "servo-motors-drives",
        name: "Servo Motors & Drives",
        count: 994,
        summary: "Precision motion amplifiers, encoders & Fanuc servo drives.",
      },
    ],
  },
  {
    id: "instrumentation-sensors",
    index: "03",
    name: "Instrumentation, Sensors & Measurement",
    summary:
      "Field instrumentation, temperature probes, transmitters, and vibration monitoring systems.",
    coverImage: "/images/catalog/automation-lab.jpg",
    subcategories: [
      {
        id: "field-sensors-probes",
        name: "Field Sensors & Probes",
        count: 10721,
        summary: "Proximity, photoelectric, ultrasonic, level & pressure sensors.",
      },
      {
        id: "vibration-monitoring",
        name: "Vibration Monitoring (Bently Nevada)",
        count: 1263,
        summary: "Bently Nevada 3300/3500 racks, proximitors & seismic probes.",
      },
      {
        id: "thermocouples-rtds",
        name: "Thermocouples & RTDs",
        count: 2087,
        summary: "Type K/J/T thermocouples, Pt100 RTDs & thermowell assemblies.",
      },
      {
        id: "transmitters",
        name: "Transmitters",
        count: 3164,
        summary: "Rosemount & HART smart pressure, differential & flow transmitters.",
      },
      {
        id: "analytical-instruments",
        name: "Analytical Instruments",
        count: 668,
        summary: "Gas analyzers, Panametrics, spectrometers & process analyzers.",
      },
      {
        id: "gauges-switches",
        name: "Gauges & Switches",
        count: 2160,
        summary: "Pressure gauges, manometers, level/flow switches & calibrators.",
      },
    ],
  },
  {
    id: "turbine-power-gen",
    index: "04",
    name: "Turbine & Power Generation Parts",
    summary:
      "Gas and steam turbine spares supporting GE, Rolls-Royce, Siemens, Solar, and Pratt & Whitney.",
    coverImage: "/images/catalog/lm2500-turbine.webp",
    subcategories: [
      {
        id: "gas-turbine-spares",
        name: "Gas Turbine Spares",
        count: 15143,
        summary:
          "LM2500, LM6000, TM2500+, Frame 5/6/7/9, Siemens V94.2/SGT & Solar Centaur/Saturn spares.",
      },
      {
        id: "hot-gas-path",
        name: "Hot Gas Path (Blades/Nozzles/Vanes)",
        count: 2238,
        summary: "Turbine blades, buckets, nozzles, vanes, shrouds & liners.",
      },
      {
        id: "aviation-engine-hot-parts",
        name: "Aviation & Engine Hot Parts",
        count: 197,
        summary:
          "CF6-80, CFM56-3/5/7, PW4000, RB211 & V2500 blades, seals, retainers & nozzle segments.",
      },
      {
        id: "engine-assemblies",
        name: "Engine Assemblies",
        count: 84,
        summary: "Complete rotor spools, stator assemblies & engine modules.",
      },
      {
        id: "ignition-flame",
        name: "Ignition & Flame Systems",
        count: 85,
        summary: "Igniter plugs, flame detectors, exciters & ignition leads.",
      },
      {
        id: "steam-turbine-spares",
        name: "Steam Turbine Spares",
        count: 6,
        summary: "Steam turbine diaphragms, SST-series & governor hardware.",
      },
    ],
  },
  {
    id: "valves-actuators",
    index: "05",
    name: "Valves, Actuators, Pneumatics & Hydraulics",
    summary:
      "Precision flow control valves, actuators, hydraulic power packs, and pneumatic automation.",
    coverImage: "/images/catalog/piping-valves.jpg",
    subcategories: [
      {
        id: "hydraulics-pneumatics",
        name: "Hydraulics & Pneumatics",
        count: 6547,
        summary: "Rexroth & Parker hydraulic pumps, cylinders, FRLs & manifolds.",
      },
      {
        id: "control-valves",
        name: "Control Valves",
        count: 2010,
        summary: "Jamesbury, Metso & Leslie proportional, globe & ball valves.",
      },
      {
        id: "solenoid-relief-valves",
        name: "Solenoid & Relief Valves",
        count: 2476,
        summary: "High-pressure solenoid, safety relief & check valves.",
      },
      {
        id: "actuators-positioners",
        name: "Actuators & Positioners",
        count: 536,
        summary: "Electric, pneumatic & hydraulic actuators with smart positioners.",
      },
    ],
  },
  {
    id: "compressors-pumps",
    index: "06",
    name: "Compressors, Pumps & Fluid Handling",
    summary:
      "Process compressors, industrial pumps, rebuild kits, and thermal exchange equipment.",
    coverImage: "/images/catalog/rotor-lp.jpg",
    subcategories: [
      {
        id: "industrial-mud-pumps",
        name: "Industrial & Mud Pumps",
        count: 1870,
        summary: "Centrifugal, metering, Goulds, Milton Roy & Zenith process pumps.",
      },
      {
        id: "compressors",
        name: "Compressors",
        count: 935,
        summary: "Atlas Copco & industrial air/gas compressor assemblies.",
      },
      {
        id: "heat-exchangers-coolers",
        name: "Heat Exchangers & Coolers",
        count: 101,
        summary: "Plate/shell-and-tube heat exchangers, coolers & blower fans.",
      },
    ],
  },
  {
    id: "mechanical-transmission",
    index: "07",
    name: "Mechanical Power Transmission",
    summary:
      "High-load bearings, gearboxes, couplings, and custom precision-machined mechanical parts.",
    coverImage: "/images/catalog/cut-metal.jpg",
    subcategories: [
      {
        id: "couplings-shafts",
        name: "Couplings & Shafts",
        count: 4750,
        summary: "Flender gear/disc couplings, precision shafts & drive spindles.",
      },
      {
        id: "machined-hardware",
        name: "Machined Hardware",
        count: 2200,
        summary: "CNC-turned spacers, shims, collars & mechanical spare parts.",
      },
      {
        id: "bearings-bushings",
        name: "Bearings & Bushings",
        count: 2418,
        summary: "Ball, roller, thrust, journal & tilting-pad turbine bearings.",
      },
      {
        id: "gearboxes-reducers",
        name: "Gearboxes & Reducers",
        count: 1026,
        summary: "Helical/planetary gearboxes, reducers, belts & sprockets.",
      },
    ],
  },
  {
    id: "seals-filters",
    index: "08",
    name: "Seals, Filters & Consumables",
    summary:
      "Sealing elements, filtration media, and industrial maintenance consumables.",
    coverImage: "/images/catalog/blades-vanes.jpg",
    subcategories: [
      {
        id: "seals-orings",
        name: "Seals & O-Rings",
        count: 2428,
        summary: "Mechanical cartridge seals, Viton/PTFE O-rings & lip seals.",
      },
      {
        id: "gaskets-lubricants",
        name: "Gaskets & Lubricants",
        count: 1773,
        summary: "Spiral-wound gaskets, gland packing, turbine oils & sealants.",
      },
      {
        id: "filters-elements",
        name: "Filters & Elements",
        count: 2273,
        summary: "AAF intake filters, lube oil, fuel & hydraulic filter elements.",
      },
    ],
  },
  {
    id: "piping-fittings",
    index: "09",
    name: "Piping, Fittings & Fasteners",
    summary:
      "High-pressure instrumentation tubing, flanges, fittings, and alloy fasteners.",
    coverImage: "/images/catalog/piping-valves.jpg",
    subcategories: [
      {
        id: "fasteners-bolts-studs",
        name: "Fasteners, Bolts & Studs",
        count: 7248,
        summary: "Inconel & alloy bolts, studs, nuts, washers, clamps & pins.",
      },
      {
        id: "tubing-pipes",
        name: "Tubing & Pipes",
        count: 4675,
        summary: "Seamless SS316/alloy instrumentation tubing, pipes & hoses.",
      },
      {
        id: "fittings-flanges",
        name: "Fittings & Flanges",
        count: 3079,
        summary: "Swagelok compression fittings, flanges, elbows, tees & unions.",
      },
    ],
  },
  {
    id: "hvac-cooling",
    index: "10",
    name: "HVAC, Heating & Cooling Solutions",
    summary:
      "Commercial and industrial air conditioning, chillers, and thermal management units.",
    coverImage: "/images/catalog/plant-hybrid.jpg",
    subcategories: [
      {
        id: "heaters-thermal-controllers",
        name: "Heaters & Thermal Controllers",
        count: 1034,
        summary: "Cabinet heaters, PID temperature controllers & thermal modules.",
      },
    ],
  },
  {
    id: "marine-heavy",
    index: "11",
    name: "Marine, Offshore & Heavy Machinery",
    summary:
      "Vessel propulsion spares, marine automation, and heavy construction equipment parts.",
    coverImage: "/images/catalog/marine-vessel.jpg",
    subcategories: [
      {
        id: "marine-offshore-spares",
        name: "Marine & Offshore Spares",
        count: 25,
        summary: "Main engine spares, bridge controls & maritime safety gear.",
      },
      {
        id: "heavy-machinery",
        name: "Heavy Machinery",
        count: 19,
        summary: "Construction, mining & heavy industrial equipment components.",
      },
    ],
  },
  {
    id: "renewables-energy",
    index: "12",
    name: "Renewables & Energy Equipment",
    summary:
      "Solar photovoltaic modules, inverters, and power conditioning hardware.",
    coverImage: "/images/catalog/renewables.jpg",
    subcategories: [
      {
        id: "solar-pv-inverters",
        name: "Solar & PV Inverters",
        count: 66,
        summary: "Utility/commercial PV modules, string inverters & wind spares.",
      },
    ],
  },
];

export const OEM_BRANDS = [
  "Allen-Bradley",
  "Siemens",
  "ABB",
  "Schneider Electric",
  "Honeywell",
  "Emerson",
  "Yokogawa",
  "Bently Nevada",
  "General Electric",
  "Rolls-Royce",
  "Pratt & Whitney",
  "Solar Turbines",
  "Woodward",
  "Triconex",
  "Parker",
  "Danfoss",
  "Mitsubishi",
  "Omron",
  "Bosch Rexroth",
];

export const CORE_SERVICES = [
  {
    title: "Obsolete & Hard-to-Find Sourcing",
    description:
      "Global procurement of brand-new, surplus-new, and tested OEM spares with rapid dispatch.",
  },
  {
    title: "MRO & Board-Level Repair",
    description:
      "VFD, PLC, PCB repair, PLC programming support, and turbine/engine overhaul services.",
  },
  {
    title: "Surplus Inventory Buy-Back",
    description:
      "Convert unused plant automation, electrical, and turbine stock into immediate capital.",
  },
  {
    title: "EPC & Turnkey Engineering",
    description:
      "Engineering, procurement, control panel retrofits, installation, and HVAC contracting.",
  },
];
