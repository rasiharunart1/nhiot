import type { Project, Requirement, Revision, Task } from "@/types/domain";

export const projects: Project[] = [
  {
    id: "iot-greenhouse",
    name: "Smart Greenhouse Monitor",
    clientName: "Agro Nusantara",
    category: "IoT Development",
    status: "Firmware Development",
    deadline: "2026-06-14",
    progress: 64,
    priority: "High",
    price: 48000000,
    description: "ESP32 telemetry, sensor fusion, dashboard monitoring, and actuator automation for greenhouse operations.",
  },
  {
    id: "factory-energy",
    name: "Factory Energy Dashboard",
    clientName: "PT Mekar Industri",
    category: "Dashboard Monitoring",
    status: "Development",
    deadline: "2026-05-29",
    progress: 42,
    priority: "Urgent",
    price: 72500000,
    description: "Real-time current transformer data pipeline with alerts, historical charts, and KPI reporting.",
  },
  {
    id: "parking-camera",
    name: "AI Parking Occupancy",
    clientName: "Kota Mandiri",
    category: "AI + IoT",
    status: "Testing",
    deadline: "2026-06-05",
    progress: 78,
    priority: "Medium",
    price: 93500000,
    description: "Edge camera occupancy detection, device health telemetry, and public dashboard prototype.",
  },
  {
    id: "cold-chain",
    name: "Cold Chain Tracker",
    clientName: "Medika Logistik",
    category: "Embedded System",
    status: "Waiting DP",
    deadline: "2026-07-02",
    progress: 18,
    priority: "Medium",
    price: 36000000,
    description: "Battery-powered temperature logger with LTE sync and compliance export.",
  },
];

export const tasks: Task[] = [
  {
    id: "task-1",
    projectId: "iot-greenhouse",
    title: "Finalize MQTT topic contract",
    description: "Lock telemetry schema before firmware and dashboard integration.",
    assignee: "Firmware Team",
    status: "In Progress",
    priority: "High",
    deadline: "2026-05-18",
  },
  {
    id: "task-2",
    projectId: "factory-energy",
    title: "Build analytics summary cards",
    description: "Add peak load, monthly usage, and abnormal usage widgets.",
    assignee: "Dashboard Team",
    status: "Todo",
    priority: "Urgent",
    deadline: "2026-05-20",
  },
  {
    id: "task-3",
    projectId: "parking-camera",
    title: "Field test camera enclosure",
    description: "Validate weatherproofing, angle, heat, and connectivity.",
    assignee: "Hardware Team",
    status: "Review",
    priority: "Medium",
    deadline: "2026-05-22",
  },
  {
    id: "task-4",
    projectId: "iot-greenhouse",
    title: "Create wiring documentation",
    description: "Document sensor, relay, and power supply wiring for maintenance.",
    assignee: "Engineer",
    status: "Done",
    priority: "Medium",
    deadline: "2026-05-12",
  },
];

export const requirements: Requirement[] = [
  {
    id: "req-1",
    projectId: "iot-greenhouse",
    title: "Offline buffering",
    description: "Device must buffer sensor readings for at least 12 hours when Wi-Fi is unavailable.",
    approved: true,
    revisionCount: 2,
  },
  {
    id: "req-2",
    projectId: "factory-energy",
    title: "Exportable energy report",
    description: "Admin can export daily and monthly energy report for finance review.",
    approved: false,
    revisionCount: 1,
  },
  {
    id: "req-3",
    projectId: "parking-camera",
    title: "Camera health alert",
    description: "System sends operational alert when camera heartbeat is missing for more than 10 minutes.",
    approved: true,
    revisionCount: 0,
  },
];

export const revisions: Revision[] = [
  {
    id: "rev-1",
    projectId: "iot-greenhouse",
    description: "Client requested humidity alert threshold to be configurable per zone.",
    source: "WhatsApp meeting recap",
    approved: true,
    createdAt: "2026-05-10T09:00:00.000Z",
  },
  {
    id: "rev-2",
    projectId: "factory-energy",
    description: "Add comparison view between factory lines for monthly electricity usage.",
    source: "Client email",
    approved: false,
    createdAt: "2026-05-12T14:30:00.000Z",
  },
];

export const finances = [
  { projectId: "iot-greenhouse", type: "DP payment", amount: 20000000 },
  { projectId: "factory-energy", type: "DP payment", amount: 30000000 },
  { projectId: "parking-camera", type: "operational cost", amount: -11500000 },
  { projectId: "iot-greenhouse", type: "component cost", amount: -8200000 },
];
