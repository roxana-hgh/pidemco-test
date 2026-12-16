import type { Task } from "@/types/tasks";

/** Initial schedule, in its initial order. */
export const tasks: Task[] = [
  { id: 101, name: "Design Review", workshop: "Design", duration: 3, status: "Completed", dependencies: [] },
  { id: 102, name: "Material Preparation", workshop: "Material", duration: 5, status: "Completed", dependencies: [101] },
  { id: 103, name: "Cutting", workshop: "Production", duration: 4, status: "Ready", dependencies: [102] },
  { id: 104, name: "Machine Setup", workshop: "Production", duration: 2, status: "Ready", dependencies: [101] },
  { id: 105, name: "Fit-up Assembly", workshop: "Production", duration: 6, status: "Waiting", dependencies: [103, 104] },
  { id: 106, name: "Welding", workshop: "Production", duration: 8, status: "Waiting", dependencies: [105] },
  { id: 107, name: "Quality Control", workshop: "Quality", duration: 2, status: "Waiting", dependencies: [106] },
  { id: 108, name: "Surface Treatment", workshop: "Finishing", duration: 3, status: "Waiting", dependencies: [107] },
  { id: 109, name: "Final Packaging", workshop: "Packaging", duration: 2, status: "Waiting", dependencies: [108] },
  { id: 110, name: "Maintenance Check", workshop: "Maintenance", duration: 1, status: "Ready", dependencies: [] },
];
