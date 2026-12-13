
export type PetSpecies = "cat" | "dog" | "rabbit";

export interface PetState {
  name: string;
  species: PetSpecies;
  hunger: number;
  happiness: number;
  energy: number;
  friendship: number;
  level: number;
  experience: number;
  mood: string;
}

export type PetAction = "feed" | "pet" | "play" | "rest";
