export type Area = "Environmental" | "Social" | "Governance";
export type Kind = "Commitment" | "Current practice" | "Measured result" | "Target" | "Historical fact" | "Withheld";

export const AREAS: Area[] = ["Environmental", "Social", "Governance"];

export const KINDS: { kind: Kind; text: string; cls: string }[] = [
  { kind: "Commitment", text: "Something we intend to do.", cls: "k-com" },
  { kind: "Current practice", text: "Something we do now, with evidence.", cls: "k-cur" },
  { kind: "Measured result", text: "A figure, with its period and method.", cls: "k-mea" },
  { kind: "Target", text: "A future goal with a date.", cls: "k-tar" },
  { kind: "Historical fact", text: "Something that happened, with a date.", cls: "k-his" },
  { kind: "Withheld", text: "Not shown until it’s verified.", cls: "k-wit" },
];

export const AREA_CLS: Record<Area, string> = { Environmental: "a-env", Social: "a-soc", Governance: "a-gov" };

export type Claim = { area: Area; kind: Kind; title: string; text: string; evidence: string; hasSource?: boolean };

export const CLAIMS: Claim[] = [
  { area: "Environmental", kind: "Commitment", title: "Use energy efficiently", text: "Look for ways to reduce the energy our operations use.", evidence: "Evidence: not yet published" },
  { area: "Environmental", kind: "Commitment", title: "Reduce and recycle waste", text: "Including old equipment, through reuse and responsible recycling.", evidence: "Evidence: not yet published" },
  { area: "Environmental", kind: "Commitment", title: "Account for our carbon", text: "Measure emissions using a recognised method before publishing figures.", evidence: "Evidence: not yet published" },
  { area: "Social", kind: "Commitment", title: "An inclusive workplace", text: "A fair, respectful place to work for everyone.", evidence: "Evidence: not yet published" },
  { area: "Social", kind: "Commitment", title: "Responsible sourcing", text: "Expect suppliers to treat people fairly — see our Modern Slavery Policy.", evidence: "Evidence: not yet published" },
  { area: "Social", kind: "Commitment", title: "Accessible services", text: "Make our services easier to use for everyone — see our Vulnerability Policy.", evidence: "Evidence: not yet published" },
  { area: "Governance", kind: "Commitment", title: "Clear oversight", text: "Named owners review this policy and its claims.", evidence: "Evidence: not yet published" },
  { area: "Governance", kind: "Commitment", title: "Honest claims", text: "No figure, badge or target without evidence behind it.", evidence: "Evidence: not yet published" },
  { area: "Governance", kind: "Historical fact", title: "Policy approved", text: "The current policy states management approval on 4 May 2024.", evidence: "Source: current policy page", hasSource: true },
];

export const countKind = (k: Kind) => CLAIMS.filter((c) => c.kind === k).length;
