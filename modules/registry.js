export const MODULES = [
  {
    id: "overview",
    label: "Overview",
    icon: "🏠",
    description: "Team home & quick launch.",
    load: () => import("./overview/overview.js"),
  },
  {
    id: "tools",
    label: "Tools",
    icon: "⚙️",
    description: "Engineering & trackside calculators.",
    load: () => import("./tools/tools.js"),
  },
  {
    id: "forms",
    label: "Forms",
    icon: "📋",
    description: "BOM, part requests & team forms.",
    load: () => import("./forms/forms.js"),
  },
];