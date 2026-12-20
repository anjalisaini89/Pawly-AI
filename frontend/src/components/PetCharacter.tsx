
interface PetCharacterProps {
  mood: string;
  reaction: string;
}

export function PetCharacter({ mood, reaction }: PetCharacterProps) {
  const currentMood = mood.toLowerCase();

  const getExpression = () => {
    if (currentMood.includes("sleep") || currentMood.includes("rest")) {
      return "😴";
    }

    if (currentMood.includes("hungry") || currentMood.includes("food")) {
      return "🥺";
    }

    if (currentMood.includes("excited") || currentMood.includes("play")) {
      return "😻";
    }

    if (currentMood.includes("happy") || currentMood.includes("love")) {
      return "😸";
    }

    return "🐱";
  };

  const isSleeping =
    currentMood.includes("sleep") || currentMood.includes("rest");

  return (
    <div className="flex flex-col items-center justify-center py-8 relative">
      <div className="relative mb-4">
        <div className="absolute inset-0 rounded-full bg-purple-300/30 blur-3xl scale-150" />

        <div
          className={`relative select-none text-9xl md:text-[140px] drop-shadow-xl ${
            isSleeping
              ? "animate-pulse"
              : "animate-bounce [animation-duration:3s]"
          }`}
        >
          {getExpression()}
        </div>

        <span className="absolute -top-2 -right-6 text-2xl animate-pulse">
          ✨
        </span>

        <span className="absolute bottom-2 -left-7 text-xl">
          💜
        </span>
      </div>

      <h3 className="text-2xl font-black mt-2">Pawly</h3>

      <p className="text-purple-500 text-sm mt-1">
        {mood}
      </p>

      <div className="bg-white/80 rounded-2xl px-5 py-3 mt-5 shadow-sm">
        <p className="text-sm font-semibold text-purple-700">
          "{reaction}"
        </p>
      </div>
    </div>
  );
}
