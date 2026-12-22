export type Stat = {
  label: string;
  value: number;
  suffix: string;
  prefix: string;
};

export const stats = [
  { label: "Happy travellers", value: 12_000, suffix: "+", prefix: "" },
  { label: "Destinations", value: 60, suffix: "+", prefix: "" },
  { label: "of experience", value: 10, suffix: "+ years", prefix: "" },
] as const satisfies readonly Stat[];
