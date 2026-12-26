
import { useCallback, useEffect, useState } from "react";
import type { PetAction, PetState } from "../types/pet";

const STORAGE_KEY = "pawly-pet-state";

const initialPet: PetState = {
  name: "Pawly",
  species: "cat",
  hunger: 35,
  happiness: 85,
  energy: 90,
  friendship: 45,
  level: 1,
  experience: 20,
  mood: "Ready to spend time with you!",
};

const clamp = (value: number) =>
  Math.max(0, Math.min(100, value));

function loadPet(): PetState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return initialPet;

    const parsed = JSON.parse(saved);

    return {
      ...initialPet,
      ...parsed,
      hunger: clamp(Number(parsed.hunger) || 0),
      happiness: clamp(Number(parsed.happiness) || 0),
      energy: clamp(Number(parsed.energy) || 0),
      friendship: clamp(Number(parsed.friendship) || 0),
      level: Math.max(1, Number(parsed.level) || 1),
      experience: clamp(Number(parsed.experience) || 0),
    };
  } catch {
    return initialPet;
  }
}

export function usePet() {
  const [pet, setPet] = useState<PetState>(loadPet);
  const [reaction, setReaction] = useState("Meow! Let's have a lovely day!");
  const [lastAction, setLastAction] = useState<PetAction | null>(null);
  const [actionVersion, setActionVersion] = useState(0);

  // Automatically update Pawly's needs every minute.
  useEffect(() => {
    const interval = window.setInterval(() => {
      setPet((current) => {
        const next = {
          ...current,
          hunger: clamp(current.hunger + 2),
          energy: clamp(current.energy - 1),
          happiness: clamp(current.happiness - 1),
        };

        if (next.hunger >= 75) {
          next.mood = "I'm getting hungry... 🍎";
        } else if (next.energy <= 20) {
          next.mood = "I could really use a nap... 😴";
        } else if (next.happiness <= 25) {
          next.mood = "I miss spending time with you... 💜";
        } else {
          next.mood = "I'm doing well! ✨";
        }

        return next;
      });
    }, 60_000);

    return () => window.clearInterval(interval);
  }, []);

  // Save pet state whenever it changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pet));
  }, [pet]);

  const canPerform = useCallback(
    (action: PetAction) => {
      if (action === "feed") return pet.hunger > 0;
      if (action === "play") return pet.energy > 0;
      if (action === "rest") return pet.energy < 100;
      return true;
    },
    [pet]
  );

  const performAction = useCallback(
    (action: PetAction) => {
      if (!canPerform(action)) return;

      setLastAction(action);
      setActionVersion((version) => version + 1);

      setPet((current) => {
        const updated = { ...current };

        if (action === "feed") {
          updated.hunger = clamp(current.hunger - 25);
          updated.happiness = clamp(current.happiness + 5);
          updated.experience += 5;
          setReaction("Mmm! My favourite snack! 🍎");
          updated.mood = "That was delicious!";
        }

        if (action === "pet") {
          updated.happiness = clamp(current.happiness + 10);
          updated.friendship = clamp(current.friendship + 10);
          updated.experience += 5;
          setReaction("Purrrrr... I love you! ❤️");
          updated.mood = "Feeling loved!";
        }

        if (action === "play") {
          updated.happiness = clamp(current.happiness + 15);
          updated.energy = clamp(current.energy - 20);
          updated.friendship = clamp(current.friendship + 8);
          updated.experience += 10;
          setReaction("Catch me if you can! 🎾");
          updated.mood = "That was so much fun!";
        }

        if (action === "rest") {
          updated.energy = clamp(current.energy + 25);
          setReaction("Wake me up when it's snack time... 😴");
          updated.mood = "A little nap sounds perfect...";
        }

        if (updated.experience >= 100) {
          updated.experience -= 100;
          updated.level += 1;
          setReaction("I LEVELLED UP! Yay! 🎉");
        }

        return updated;
      });
    },
    [canPerform]
  );

  return {
    pet,
    reaction,
    lastAction,
    actionVersion,
    canPerform,
    performAction,
  };
}
