export type MissionStatus =
  | "Active"
  | "Planned"
  | "Completed";

export interface Mission {
  id: string;
  name: string;
  date: string;
  destination: string;
  status: MissionStatus;
  progress: number;
  vehicle: string;
  description: string;
  image: string;
  crew: string[];
}