
import { useCallback, useEffect, useState } from "react";
import type { PetAction, PetMood, PetState } from "../types/pet";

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
  isSleeping: false,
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
      isSleeping: Boolean(parsed.isSleeping),
    };
  } catch {
    return initialPet;
  }
}

// Determine mood from Pawly's needs.
function getMood(pet: PetState): PetMood {
  if (pet.isSleeping) return "sleepy";
  if (pet.hunger >= 75) return "hungry";
  if (pet.energy <= 20) return "sleepy";
  if (pet.happiness <= 25) return "sad";

  return "happy";
}

// Apply needs progression over elapsed minutes.
function applyTimeProgression(
  current: PetState,
  minutes: number
): PetState {
  const next = { ...current };

  if (next.isSleeping) {
    // Sleeping: recover energy and slowly become hungry.
    next.energy = clamp(next.energy + minutes * 3);
    next.hunger = clamp(next.hunger + minutes);
  } else {
    // Awake: normal needs decay.
    next.hunger = clamp(next.hunger + minutes * 2);
    next.energy = clamp(next.energy - minutes);
    next.happiness = clamp(next.happiness - minutes);
  }

  next.mood = getMood(next);

  return next;
}

export function usePet() {
  const [pet, setPet] = useState<PetState>(loadPet);

  const [reaction, setReaction] = useState(
    "Meow! Let's have a lovely day!"
  );

  const [lastAction, setLastAction] =
    useState<PetAction | null>(null);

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
        setPet((current) =>
          applyTimeProgression(current, minutesAway)
        );
      }
    }

    localStorage.setItem(LAST_VISIT_KEY, String(now));
  }, []);

  // Automatically update Pawly every minute.
  useEffect(() => {
    const interval = window.setInterval(() => {
      setPet((current) =>
        applyTimeProgression(current, 1)
      );

      localStorage.setItem(
        LAST_VISIT_KEY,
        String(Date.now())
      );
    }, 60_000);

    return () => window.clearInterval(interval);
  }, []);

  // Save pet state whenever it changes.
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(pet)
    );
  }, [pet]);

  // Record the latest visit when the tab closes.
  useEffect(() => {
    const updateLastVisit = () => {
      localStorage.setItem(
        LAST_VISIT_KEY,
        String(Date.now())
      );
    };

    window.addEventListener("pagehide", updateLastVisit);

    return () => {
      window.removeEventListener(
        "pagehide",
        updateLastVisit
      );
    };
  }, []);

  // Check whether an action is allowed.
  const canPerform = useCallback(
    (action: PetAction) => {
      if (pet.isSleeping) return false;

      if (action === "feed") return pet.hunger > 0;
      if (action === "play") return pet.energy > 0;
      if (action === "rest") return pet.energy < 100;

      return true;
    },
    [pet]
  );

  // Perform pet actions.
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
          updated.mood = "happy";
        }

        if (action === "pet") {
          updated.happiness = clamp(current.happiness + 10);
          updated.friendship = clamp(current.friendship + 10);
          updated.experience += 5;

          setReaction("Purrrrr... I love you! ❤️");
          updated.mood = "excited";
        }

        if (action === "play") {
          updated.happiness = clamp(current.happiness + 15);
          updated.energy = clamp(current.energy - 20);
          updated.friendship = clamp(current.friendship + 8);
          updated.experience += 10;

          setReaction("Catch me if you can! 🎾");
          updated.mood = "excited";
        }

        if (action === "rest") {
          updated.isSleeping = true;
          updated.mood = "sleepy";

          setReaction(
            "Goodnight! I'll feel better after some sleep. 😴"
          );
        }

        // Handle level progression.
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

  // Wake Pawly up.
  const wakeUp = useCallback(() => {
    if (!pet.isSleeping) return;

    setPet((current) => {
      const updated = {
        ...current,
        isSleeping: false,
      };

      updated.mood = getMood(updated);

      return updated;
    });

    setLastAction(null);
    setActionVersion((version) => version + 1);

    setReaction("Good morning! I feel refreshed! ☀️");
  }, [pet.isSleeping]);

  return {
    pet,
    reaction,
    lastAction,
    actionVersion,
    canPerform,
    performAction,
    wakeUp,
  };
}
