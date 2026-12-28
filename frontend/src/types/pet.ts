
export type PetSpecies = "cat" | "dog" | "rabbit";

export type PetAction = "feed" | "pet" | "play" | "rest";

export type PetMood =
  | "happy"
  | "hungry"
  | "sleepy"
  | "sad"
  | "excited"
  | "content";

export interface PetState {
  name: string;
  species: PetSpecies;
  hunger: number;
  happiness: number;
  energy: number;
  friendship: number;
  level: number;
  experience: number;
  mood: PetMood;
  isSleeping: boolean;
}
