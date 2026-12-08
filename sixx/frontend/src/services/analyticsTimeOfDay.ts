export type DaypartKey = "night" | "morning" | "afternoon" | "evening";

export interface AnalyticsDaypart {
  key: DaypartKey;
  label: string;
  range: string;
  value: number;
  share: number;
}
