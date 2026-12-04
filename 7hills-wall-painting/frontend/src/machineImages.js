import { apiUrl } from "./api.js";

const fallbackImages = [
  "/machine-lion.png",
  "/machine-cherry.png",
  "/machine-peacock.png"
];

export function machineImageUrl(machine, index) {
  return machine.image ? apiUrl(machine.image) : fallbackMachineImage(index);
}

export function fallbackMachineImage(index) {
  return fallbackImages[index] || "/wall-machine.png";
}
