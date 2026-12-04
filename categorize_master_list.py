"""Categorize all 61,939 products in exports/master-list.xlsx into 12 Main Categories and 47 Sub-Categories."""

from __future__ import annotations

import re
from typing import Any

import pandas as pd
from openpyxl.styles import Font

INPUT_XLSX = "exports/master-list.xlsx"
OUTPUT_XLSX = "exports/master-list-categorized.xlsx"

# Priority-ordered rules: (Main Category, Sub-Category, compiled regex)
SUBCATEGORY_RULES: list[tuple[str, str, re.Pattern[str]]] = [
    # 03 · Instrumentation, Sensors & Measurement (6)
    (
        "03 · Instrumentation, Sensors & Measurement",
        "Vibration Monitoring (Bently Nevada)",
        re.compile(r"\b(bently\s*nevada|3300|3500|proximitor|vibration|accelerometer|seismic)\b", re.I),
    ),
    (
        "03 · Instrumentation, Sensors & Measurement",
        "Thermocouples & RTDs",
        re.compile(r"\b(thermocouple|rtd|pt100|thermowell|temperature\s*sensor|temp\s*probe)\b", re.I),
    ),
    (
        "03 · Instrumentation, Sensors & Measurement",
        "Transmitters",
        re.compile(r"\b(transmitter|rosemount|dp\s*cell|differential\s*pressure)\b", re.I),
    ),
    (
        "03 · Instrumentation, Sensors & Measurement",
        "Analytical Instruments",
        re.compile(r"\b(analytical|analyser|analyzer|panametrics|spectrometer|chromatograph|ph\s*meter|conductivity)\b", re.I),
    ),
    (
        "03 · Instrumentation, Sensors & Measurement",
        "Gauges & Switches",
        re.compile(r"\b(gauge|gage|manometer|pressure\s*switch|level\s*switch|flow\s*switch|indicator|meter|calibrator)\b", re.I),
    ),
    (
        "03 · Instrumentation, Sensors & Measurement",
        "Field Sensors & Probes",
        re.compile(r"\b(sensor|probe|transducer|detector|proximity|photoelectric|ultrasonic|instrumentation)\b", re.I),
    ),
    # 01 · Automation & Control Systems (6)
    (
        "01 · Automation & Control Systems",
        "ESD / Safety Systems",
        re.compile(r"\b(esd|emergency\s*shutdown|triconex|triplex|hima|safety\s*controller|sil[\s-]?\d)\b", re.I),
    ),
    (
        "01 · Automation & Control Systems",
        "DCS Systems (800xA / Mark VI)",
        re.compile(r"\b(dcs|800xa|mark\s*vi|mark\s*v|speedtronic|foxboro|procontrol|is200|ds200|emerson\s*deltav|ovation)\b", re.I),
    ),
    (
        "01 · Automation & Control Systems",
        "HMIs & Terminals",
        re.compile(r"\b(hmi|panelview|operator\s*panel|graphic\s*terminal|touch\s*screen|display\s*panel)\b", re.I),
    ),
    (
        "01 · Automation & Control Systems",
        "I/O & Comm Modules",
        re.compile(r"\b(i/o|io\s*module|input\s*module|output\s*module|analog\s*input|analog\s*output|digital\s*input|digital\s*output|comm\w*\s*module|fieldbus|profibus|modbus|gateway|ic200|ic69)\b", re.I),
    ),
    (
        "01 · Automation & Control Systems",
        "Control Retrofits & Panels",
        re.compile(r"\b(scada|retrofit|marshalling|control\s*panel|control\s*cabinet|woodward)\b", re.I),
    ),
    (
        "01 · Automation & Control Systems",
        "PLCs",
        re.compile(r"\b(plc|programmable\s*logic|controllogix|compactlogix|allen[\s-]*bradley|allen\s*bradly|modicon|simatic|s7-\d+|cpu\s*module|processor\s*module|controller|automation)\b", re.I),
    ),
    # 02 · Electrical, Drives & Power Systems (7)
    (
        "02 · Electrical, Drives & Power Systems",
        "Servo Motors & Drives",
        re.compile(r"\b(servo\s*drive|servo\s*motor|servo\s*amplifier|encoder|fanuc\s*servo)\b", re.I),
    ),
    (
        "02 · Electrical, Drives & Power Systems",
        "VFDs & Drives",
        re.compile(r"\b(vfd|variable\s*frequency|frequency\s*drive|ac\s*drive|dc\s*drive|inverter|soft\s*starter|ge\s*drive)\b", re.I),
    ),
    (
        "02 · Electrical, Drives & Power Systems",
        "Circuit Breakers & Fuses",
        re.compile(r"\b(circuit\s*breaker|breaker|mccb|mcb|acb|fuse|surge\s*arrester)\b", re.I),
    ),
    (
        "02 · Electrical, Drives & Power Systems",
        "Relays & Protection",
        re.compile(r"\b(relay|protection\s*relay|overload\s*relay|solid\s*state\s*relay)\b", re.I),
    ),
    (
        "02 · Electrical, Drives & Power Systems",
        "Contactors & Switches",
        re.compile(r"\b(contactor|pushbutton|selector\s*switch|limit\s*switch|toggle\s*switch)\b", re.I),
    ),
    (
        "02 · Electrical, Drives & Power Systems",
        "Electric Motors & Generators",
        re.compile(r"\b(motor|baldor|generator|genset|sgen-|alternator|exciter|avr|starter)\b", re.I),
    ),
    (
        "02 · Electrical, Drives & Power Systems",
        "Power Supplies & Cables",
        re.compile(r"\b(power\s*suppl|ups|rectifier|transformer|switchgear|cable|wire|harness|terminal\s*block|vicor|gutor|electrical)\b", re.I),
    ),
    # 05 · Valves, Actuators, Pneumatics & Hydraulics (4)
    (
        "05 · Valves, Actuators, Pneumatics & Hydraulics",
        "Actuators & Positioners",
        re.compile(r"\b(actuator|positioner|rotork|limitorque)\b", re.I),
    ),
    (
        "05 · Valves, Actuators, Pneumatics & Hydraulics",
        "Solenoid & Relief Valves",
        re.compile(r"\b(solenoid|relief\s*valve|safety\s*valve|check\s*valve)\b", re.I),
    ),
    (
        "05 · Valves, Actuators, Pneumatics & Hydraulics",
        "Hydraulics & Pneumatics",
        re.compile(r"\b(hydraulic|pneumatic|cylinder|frl|manifold|rexroth|parker)\b", re.I),
    ),
    (
        "05 · Valves, Actuators, Pneumatics & Hydraulics",
        "Control Valves",
        re.compile(r"\b(valve|jamesbury|leslie|metso|regulator)\b", re.I),
    ),
    # 06 · Compressors, Pumps & Fluid Handling (3)
    (
        "06 · Compressors, Pumps & Fluid Handling",
        "Compressors",
        re.compile(r"\b(compressor|atlas\s*copco)\b", re.I),
    ),
    (
        "06 · Compressors, Pumps & Fluid Handling",
        "Heat Exchangers & Coolers",
        re.compile(r"\b(heat\s*exchanger|cooler|blower|fan|radiator)\b", re.I),
    ),
    (
        "06 · Compressors, Pumps & Fluid Handling",
        "Industrial & Mud Pumps",
        re.compile(r"\b(pump|impeller|milton\s*roy|zenith\s*pump|goulds)\b", re.I),
    ),
    # 08 · Seals, Filters & Consumables (3)
    (
        "08 · Seals, Filters & Consumables",
        "Filters & Elements",
        re.compile(r"\b(filter|element|strainer|coalescer|cartridge|aaf)\b", re.I),
    ),
    (
        "08 · Seals, Filters & Consumables",
        "Seals & O-Rings",
        re.compile(r"\b(seal|o-ring|oring|mechanical\s*seal|lip\s*seal)\b", re.I),
    ),
    (
        "08 · Seals, Filters & Consumables",
        "Gaskets & Lubricants",
        re.compile(r"\b(gasket|packing|lubricant|grease|oil|anti-seize|consumable)\b", re.I),
    ),
    # 09 · Piping, Fittings & Fasteners (3)
    (
        "09 · Piping, Fittings & Fasteners",
        "Tubing & Pipes",
        re.compile(r"\b(tubing|tube|pipe|piping|hose)\b", re.I),
    ),
    (
        "09 · Piping, Fittings & Fasteners",
        "Fittings & Flanges",
        re.compile(r"\b(flange|fitting|adapter|elbow|tee|union|nipple|swagelok)\b", re.I),
    ),
    (
        "09 · Piping, Fittings & Fasteners",
        "Fasteners, Bolts & Studs",
        re.compile(r"\b(fastener|bolt|stud|nut|washer|screw|rivet|pin|clamp|bracket|retainer|ring\s*retaining|hardware)\b", re.I),
    ),
    # 07 · Mechanical Power Transmission (4)
    (
        "07 · Mechanical Power Transmission",
        "Bearings & Bushings",
        re.compile(r"\b(bearing|bushing|sleeve|journal|thrust)\b", re.I),
    ),
    (
        "07 · Mechanical Power Transmission",
        "Couplings & Shafts",
        re.compile(r"\b(coupling|shaft|flender)\b", re.I),
    ),
    (
        "07 · Mechanical Power Transmission",
        "Gearboxes & Reducers",
        re.compile(r"\b(gearbox|gear\s*unit|reducer|gear|sprocket|belt|pulley|chain)\b", re.I),
    ),
    (
        "07 · Mechanical Power Transmission",
        "Machined Hardware",
        re.compile(r"\b(mechanical\s*spare|machined|spacer|shim|keyway|collar|housing)\b", re.I),
    ),
    # 10 · HVAC, Heating & Cooling (2)
    (
        "10 · HVAC, Heating & Cooling",
        "Industrial AC & Chillers",
        re.compile(r"\b(hvac|chiller|air\s*conditioning|refrigeration|condenser|evaporator|ventilation)\b", re.I),
    ),
    (
        "10 · HVAC, Heating & Cooling",
        "Heaters & Thermal Controllers",
        re.compile(r"\b(heater|heating|thermal|thermostat)\b", re.I),
    ),
    # 11 · Marine, Offshore & Heavy Machinery (2)
    (
        "11 · Marine, Offshore & Heavy Machinery",
        "Marine & Offshore Spares",
        re.compile(r"\b(marine|maritime|offshore|vessel|ship|propulsion)\b", re.I),
    ),
    (
        "11 · Marine, Offshore & Heavy Machinery",
        "Heavy Machinery",
        re.compile(r"\b(heavy\s*machinery|excavator|crane|mining|agricultural|construction)\b", re.I),
    ),
    # 12 · Renewables & Energy Equipment (2)
    (
        "12 · Renewables & Energy Equipment",
        "Solar & PV Inverters",
        re.compile(r"\b(solar|photovoltaic|pv\s*inverter|wind\s*turbine|renewable)\b", re.I),
    ),
    (
        "12 · Renewables & Energy Equipment",
        "Energy Storage (BESS)",
        re.compile(r"\b(bess|battery\s*energy\s*storage|energy\s*storage)\b", re.I),
    ),
    # 04 · Turbine & Power Generation Parts (5)
    (
        "04 · Turbine & Power Generation Parts",
        "Hot Gas Path (Blades/Nozzles/Vanes)",
        re.compile(r"\b(blade|vane|bucket|nozzle|combustor|liner|shroud|diaphragm|hot\s*gas)\b", re.I),
    ),
    (
        "04 · Turbine & Power Generation Parts",
        "Engine Assemblies",
        re.compile(r"\b(engine\s*assembl|rotor|stator|spool|module\s*assembl)\b", re.I),
    ),
    (
        "04 · Turbine & Power Generation Parts",
        "Ignition & Flame Systems",
        re.compile(r"\b(igniter|ignition|flame\s*detect|spark\s*plug)\b", re.I),
    ),
    (
        "04 · Turbine & Power Generation Parts",
        "Steam Turbine Spares",
        re.compile(r"\b(steam\s*turbine|sst-)\b", re.I),
    ),
    (
        "04 · Turbine & Power Generation Parts",
        "Gas Turbine Spares",
        re.compile(
            r"\b(turbine|lm2500|lm6000|lm5000|lm100|cfm56|sgt|frame\s*[5679]|"
            r"pratt\s*&?\s*whitney|rolls[\s-]*royce|solar\s*turbine|nuovo\s*pignone|"
            r"alstom|ansaldo|ge)\b",
            re.I,
        ),
    ),
]


def classify_row(cat: Any, name: Any, desc: Any, brand: Any) -> tuple[str, str]:
    """Return (Main Category, Sub-Category) for a product row."""
    cat_s = "" if pd.isna(cat) else str(cat)
    name_s = "" if pd.isna(name) else str(name)
    desc_s = "" if pd.isna(desc) else str(desc)
    brand_s = "" if pd.isna(brand) else str(brand)

    primary_text = f"{cat_s} | {name_s} | {brand_s}"
    for main_cat, sub_cat, pattern in SUBCATEGORY_RULES:
        if pattern.search(primary_text):
            return main_cat, sub_cat

    if desc_s:
        for main_cat, sub_cat, pattern in SUBCATEGORY_RULES:
            if pattern.search(desc_s):
                return main_cat, sub_cat

    return "04 · Turbine & Power Generation Parts", "Gas Turbine Spares"


def apply_classification(df: pd.DataFrame) -> pd.DataFrame:
    """Insert 'Modus Category' and 'Modus Sub-Category' right after 'Category'."""
    df = df.copy()
    results = [
        classify_row(c, n, d, b)
        for c, n, d, b in zip(
            df["Category"],
            df["Product Name"],
            df["Short Description"],
            df["Brand"],
        )
    ]
    main_cats = [r[0] for r in results]
    sub_cats = [r[1] for r in results]

    for col in ("Modus Category", "Modus Sub-Category"):
        if col in df.columns:
            df = df.drop(columns=[col])

    idx = list(df.columns).index("Category") + 1
    df.insert(idx, "Modus Category", main_cats)
    df.insert(idx + 1, "Modus Sub-Category", sub_cats)
    return df


def format_worksheet(ws: Any, max_width: int = 55) -> None:
    """Bold header, freeze top row, enable autofilter, and auto-fit columns."""
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = ws.dimensions
    for cell in ws[1]:
        cell.font = Font(bold=True)
    for col_cells in ws.columns:
        sample = col_cells[:250]
        max_len = max(
            len(str(c.value)) if c.value is not None else 0 for c in sample
        )
        col_letter = col_cells[0].column_letter
        ws.column_dimensions[col_letter].width = min(max(max_len + 3, 14), max_width)


def main() -> None:
    print(f"Reading {INPUT_XLSX}...")
    df_store = pd.read_excel(INPUT_XLSX, sheet_name="Storefront Ready (Real Images)")
    df_all = pd.read_excel(INPUT_XLSX, sheet_name="All Master Products")

    print("Classifying into 12 Main Categories -> 47 Sub-Categories...")
    df_store = apply_classification(df_store)
    df_all = apply_classification(df_all)

    # Build Main + Sub-Category Summary
    all_grouped = (
        df_all.groupby(["Modus Category", "Modus Sub-Category"])
        .size()
        .reset_index(name="All Master Products")
    )
    store_grouped = (
        df_store.groupby(["Modus Category", "Modus Sub-Category"])
        .size()
        .reset_index(name="Storefront Ready (Real Images)")
    )
    df_summary = all_grouped.merge(
        store_grouped,
        on=["Modus Category", "Modus Sub-Category"],
        how="left",
    )
    df_summary["Storefront Ready (Real Images)"] = (
        df_summary["Storefront Ready (Real Images)"].fillna(0).astype(int)
    )
    df_summary["Share (%)"] = (
        (df_summary["All Master Products"] / len(df_all)) * 100
    ).round(2)
    df_summary = df_summary.sort_values(
        ["Modus Category", "All Master Products"], ascending=[True, False]
    ).reset_index(drop=True)

    print(f"Total Sub-Categories populated: {len(df_summary)}")
    print(df_summary.to_string(index=False))

    print(f"Writing {OUTPUT_XLSX}...")
    with pd.ExcelWriter(OUTPUT_XLSX, engine="openpyxl") as writer:
        df_summary.to_excel(writer, index=False, sheet_name="Category Summary")
        df_store.to_excel(
            writer, index=False, sheet_name="Storefront Ready (Categorized)"
        )
        df_all.to_excel(writer, index=False, sheet_name="All Master Products")

        format_worksheet(writer.sheets["Category Summary"], max_width=45)
        format_worksheet(writer.sheets["Storefront Ready (Categorized)"])
        format_worksheet(writer.sheets["All Master Products"])

    print(f"Done! Saved {OUTPUT_XLSX}.")


if __name__ == "__main__":
    main()
