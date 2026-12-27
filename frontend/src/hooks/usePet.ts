
import { useCallback, useEffect, useState } from "react";
import type { PetAction, PetState } from "../types/pet";

const STORAGE_KEY = "pawly-pet-state";
const LAST_VISIT_KEY = "pawly-last-visit";

const initialPet: PetState = {
  name: "Pawly",
  species: "cat",
  hunger: 35,
  happiness: 85,
  energy: 90,
  friendship: 45,
  level: 1,
  experience: 20,
  mood: "happy",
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

function updateMood(pet: PetState): PetState {
  let mood = "happy";

  if (pet.hunger >= 75) {
    mood = "hungry";
  } else if (pet.energy <= 20) {
    mood = "sleepy";
  } else if (pet.happiness <= 25) {
    mood = "sad";
  }

  return { ...pet, mood };
}

function applyDecay(pet: PetState, minutes: number): PetState {
  return updateMood({
    ...pet,
    hunger: clamp(pet.hunger + minutes * 2),
    energy: clamp(pet.energy - minutes),
    happiness: clamp(pet.happiness - minutes),
  });
}

export function usePet() {
  const [pet, setPet] = useState<PetState>(loadPet);
  const [reaction, setReaction] = useState(
    "Meow! Let's have a lovely day!"
  );
  const [lastAction, setLastAction] = useState<PetAction | null>(null);
  const [actionVersion, setActionVersion] = useState(0);

  // Apply offline progression when Pawly is opened.
  useEffect(() => {
    const now = Date.now();
    const lastVisit = Number(
      localStorage.getItem(LAST_VISIT_KEY)
    );

    if (lastVisit > 0 && now > lastVisit) {
      const elapsedMinutes = Math.floor(
        (now - lastVisit) / 60_000
      );

      const minutesAway = Math.min(elapsedMinutes, 1440);

      if (minutesAway > 0) {
        setPet((current) => applyDecay(current, minutesAway));
      }
    }

    localStorage.setItem(LAST_VISIT_KEY, String(now));
  }, []);

  // Automatically update Pawly's needs every minute.
  useEffect(() => {
    const interval = window.setInterval(() => {
      setPet((current) => applyDecay(current, 1));
      localStorage.setItem(
        LAST_VISIT_KEY,
        String(Date.now())
      );
    }, 60_000);

    return () => window.clearInterval(interval);
  }, []);

  // Save pet state whenever it changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pet));
  }, [pet]);

  // Record the latest visit when the tab is closed or hidden.
  useEffect(() => {
    const updateLastVisit = () => {
      localStorage.setItem(
        LAST_VISIT_KEY,
        String(Date.now())
      );
    };

    window.addEventListener("pagehide", updateLastVisit);

    return () => {
      window.removeEventListener("pagehide", updateLastVisit);
    };
  }, []);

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
        }

        if (action === "pet") {
          updated.happiness = clamp(current.happiness + 10);
          updated.friendship = clamp(current.friendship + 10);
          updated.experience += 5;

          setReaction("Purrrrr... I love you! ❤️");
        }

        if (action === "play") {
          updated.happiness = clamp(current.happiness + 15);
          updated.energy = clamp(current.energy - 20);
          updated.friendship = clamp(current.friendship + 8);
          updated.experience += 10;

          setReaction("Catch me if you can! 🎾");
        }

        if (action === "rest") {
          updated.energy = clamp(current.energy + 25);

          setReaction("Wake me up when it's snack time... 😴");
        }

        // Handle level progression.
        if (updated.experience >= 100) {
          updated.experience -= 100;
          updated.level += 1;
          setReaction("I LEVELLED UP! Yay! 🎉");
        }

        return updateMood(updated);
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
