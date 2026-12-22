
import { useEffect, useState } from "react";
import type { PetState, PetAction } from "../types/pet";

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

    const parsed = JSON.parse(saved) as PetState;

    if (
      typeof parsed.name !== "string" ||
      !["cat", "dog", "rabbit"].includes(parsed.species) ||
      !Number.isInteger(parsed.level) ||
      parsed.level < 1
    ) {
      return initialPet;
    }

    return {
      ...initialPet,
      ...parsed,
      hunger: clamp(Number(parsed.hunger)),
      happiness: clamp(Number(parsed.happiness)),
      energy: clamp(Number(parsed.energy)),
      friendship: clamp(Number(parsed.friendship)),
      experience: clamp(Number(parsed.experience)),
    };
  } catch {
    return initialPet;
  }
}

const actionEffects: Record<PetAction, Partial<PetState>> = {
  feed: {
    hunger: -25,
    happiness: 5,
    experience: 5,
    mood: "That was delicious!",
  },

  pet: {
    happiness: 10,
    friendship: 10,
    experience: 5,
    mood: "Feeling loved!",
  },

  play: {
    happiness: 15,
    energy: -20,
    friendship: 8,
    experience: 10,
    mood: "That was so much fun!",
  },

  rest: {
    energy: 25,
    mood: "A little nap sounds perfect...",
  },
};

const reactions: Record<PetAction, string> = {
  feed: "Mmm! My favourite snack! 🍎",
  pet: "Purrrrr... I love you! ❤️",
  play: "Catch me if you can! 🎾",
  rest: "Wake me up when it's snack time... 😴",
};

export function usePet() {
  const [pet, setPet] = useState<PetState>(loadPet);

  const [reaction, setReaction] = useState(
    "Purr... you're finally here! 🐾"
  );

  // Track the most recent interaction.
  const [lastAction, setLastAction] =
    useState<PetAction | null>(null);

  // Increment to retrigger animations on repeated actions.
  const [actionVersion, setActionVersion] = useState(0);

  // Persist pet state.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pet));
  }, [pet]);

  // Check whether an action is available.
  const canPerform = (action: PetAction): boolean => {
    switch (action) {
      case "feed":
        return pet.hunger > 0;

      case "play":
        return pet.energy > 0;

      case "rest":
        return pet.energy < 100;

      case "pet":
        return true;

      default:
        return false;
    }
  };

  // Perform pet interaction.
  const performAction = (action: PetAction) => {
    if (!canPerform(action)) return;

    const effects = actionEffects[action];

    // Trigger character animation.
    setLastAction(action);
    setActionVersion((version) => version + 1);

    // Update pet statistics.
    setPet((previous) => {
      const next = { ...previous };

      if (effects.hunger !== undefined) {
        next.hunger = clamp(
          previous.hunger + effects.hunger
        );
      }

      if (effects.happiness !== undefined) {
        next.happiness = clamp(
          previous.happiness + effects.happiness
        );
      }

      if (effects.energy !== undefined) {
        next.energy = clamp(
          previous.energy + effects.energy
        );
      }

      if (effects.friendship !== undefined) {
        next.friendship = clamp(
          previous.friendship + effects.friendship
        );
      }

      if (effects.mood !== undefined) {
        next.mood = effects.mood;
      }

      // XP and level progression.
      const xp =
        previous.experience + (effects.experience ?? 0);

      if (xp >= 100) {
        next.level =
          previous.level + Math.floor(xp / 100);

        next.experience = xp % 100;
      } else {
        next.experience = xp;
      }

      return next;
    });

    // Update character dialogue.
    setReaction(reactions[action]);
  };

  return {
    pet,
    reaction,
    lastAction,
    actionVersion,
    canPerform,
    performAction,
  };
}
