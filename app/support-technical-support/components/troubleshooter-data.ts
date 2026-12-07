export type ServiceId = "broadband" | "mobile" | "landline" | "business" | "iot" | "unsure";
export type Check = { title: string; text: string; warning?: string };

export const SERVICES: { id: ServiceId; label: string }[] = [
  { id: "broadband", label: "Broadband & Wi-Fi" },
  { id: "mobile", label: "Mobile & eSIM" },
  { id: "landline", label: "Landline & VoIP" },
  { id: "business", label: "Business services" },
  { id: "iot", label: "IoT / M2M" },
  { id: "unsure", label: "Not sure" },
];

export const PROBLEMS: Record<ServiceId, string[]> = {
  broadband: ["No internet at all", "Slow speeds", "Weak or patchy Wi-Fi", "Keeps dropping out", "Something else"],
  mobile: ["No signal", "Mobile data not working", "Can’t make or receive calls", "eSIM problem", "Something else"],
  landline: ["No dial tone", "Calls fail or drop", "Noisy or crackly line", "Something else"],
  business: ["Whole site is down", "Phone system problem", "A device is offline", "Something else"],
  iot: ["Device offline", "Data isn’t coming through", "SIM looks inactive", "Something else"],
  unsure: ["Nothing is working", "Something is slow", "Something else"],
};

export const CHECKS: Record<ServiceId, Check[]> = {
  broadband: [
    { title: "Check your equipment lights", text: "Look at your router (and fibre box, if you have one). Note any orange or red lights." },
    { title: "Check cables and power", text: "Make sure cables are firmly plugged in and the power is on." },
    {
      title: "Restart your router",
      text: "Switch it off, wait a short time, then switch it back on. Give it a few minutes to reconnect.",
      warning: "Don’t use a reset button or pinhole unless we ask — a full reset can wipe your settings.",
    },
    { title: "Try a cable or another device", text: "If it works on a cable but not Wi-Fi, the issue is likely your Wi-Fi, not the line." },
  ],
  mobile: [
    { title: "Check signal and airplane mode", text: "Make sure airplane mode is off and look at the signal bars." },
    { title: "Restart your phone", text: "Switch it off fully, wait a moment, then switch it back on." },
    { title: "Check mobile data settings", text: "Make sure mobile data is on — and roaming too, if you’re abroad." },
    {
      title: "Check your SIM or eSIM is switched on",
      text: "In settings, check the Zoiko line is on and selected for calls and data.",
      warning: "Don’t delete your eSIM unless we ask — you may need a new one to get it back.",
    },
  ],
  landline: [
    { title: "Check the phone is plugged in", text: "Make sure your handset is in the right socket or router phone port." },
    { title: "Try another handset", text: "If you have one, try a different phone — or charge your cordless handset." },
    { title: "Restart your router", text: "Digital phone lines run through your router. Switch it off and on again." },
    {
      title: "Check for a power cut",
      text: "Digital landlines need power to work.",
      warning: "In a power cut your landline may not work — use a mobile to call 999.",
    },
  ],
  business: [
    { title: "Check how many are affected", text: "Is it one person, one device, or the whole site? Make a note." },
    { title: "Check site power and equipment", text: "Look for power problems or warning lights on network equipment." },
    {
      title: "Restart the single affected device",
      text: "Only restart the one device that isn’t working.",
      warning: "Don’t change phone-system or network settings — ask your authorised admin.",
    },
  ],
  iot: [
    { title: "Check the device has power", text: "Make sure it’s switched on and its battery or supply is working." },
    { title: "Check it’s in coverage", text: "Has the device moved somewhere with weaker signal, like a basement?" },
    {
      title: "Restart the device, if it’s safe",
      text: "Only if it’s easy to reach and won’t interrupt anything important.",
      warning: "Don’t remove SIMs from deployed devices unless your admin asks.",
    },
  ],
  unsure: [
    { title: "Restart the device", text: "Switch it off, wait a moment, then switch it back on." },
    { title: "Check power and cables", text: "Make sure everything is plugged in and switched on." },
    { title: "Try another device", text: "If one device works and another doesn’t, the problem is probably the device." },
  ],
};

export const RESULTS = ["Yes, it’s working now", "Partly — it’s better but not right", "No, it’s still not working"];

export const STEPS = ["Service", "Problem", "Safe checks", "Result", "Next step"];
