
interface PetCharacterProps {
  mood: string;
  reaction: string;
}

export function PetCharacter({ mood, reaction }: PetCharacterProps) {
  const currentMood = mood.toLowerCase();

  const getExpression = () => {
    if (currentMood.includes("sleep")) return "😴";
    if (currentMood.includes("hungry")) return "🥺";
    if (currentMood.includes("excited")) return "😻";
    if (currentMood.includes("happy")) return "😸";
    return "🐱";
  };

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="relative mb-5">
        <div className="absolute inset-0 scale-150 rounded-full bg-purple-300/20 blur-3xl" />

        <div className="relative animate-bounce text-8xl drop-shadow-xl">
          {getExpression()}
        </div>

        <span className="absolute -right-5 top-0 animate-pulse text-2xl">
          ✨
        </span>
        <span className="absolute -left-6 bottom-2 text-xl">
          💜
        </span>
      </div>

      <h2 className="text-2xl font-bold text-purple-950">
        Pawly
      </h2>

      <p className="mt-2 rounded-full bg-purple-100 px-5 py-2 text-sm text-purple-700">
        {reaction || mood}
      </p>

      <p className="mt-3 text-xs text-purple-400">
        Your little work companion ♡
      </p>
    </div>
  );
}
