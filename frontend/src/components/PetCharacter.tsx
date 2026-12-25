
import type { PetAction } from "../types/pet";

interface PetCharacterProps {
  mood: string;
  reaction: string;
  action: PetAction | null;
  actionVersion: number;
}

export function PetCharacter({
  mood,
  reaction,
  action,
  actionVersion,
}: PetCharacterProps) {
  const sleeping = action === "rest";
  const excited = action === "play";
  const eating = action === "feed";
  const beingPetted = action === "pet";

  const animationClass = (() => {
    switch (action) {
      case "feed":
        return "pawly-feed";
      case "pet":
        return "pawly-pet";
      case "play":
        return "pawly-play";
      case "rest":
        return "pawly-rest";
      default:
        return "pawly-idle";
    }
  })();

  const effect = (() => {
    switch (action) {
      case "feed":
        return "🍎";
      case "pet":
        return "💗";
      case "play":
        return "✨";
      case "rest":
        return "💤";
      default:
        return "💜";
    }
  })();

  return (
    <div className="flex flex-col items-center justify-center py-8 relative">
      <div className="relative w-64 h-64">

        {/* Soft background glow */}
        <div className="absolute inset-0 rounded-full bg-purple-300/30 blur-3xl scale-75" />

        {/* Animated kitten */}
        <div
          key={actionVersion}
          className={`relative w-full h-full ${animationClass}`}
        >
          <svg
            viewBox="0 0 260 260"
            className="w-full h-full drop-shadow-xl"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Pawly, a cute lavender kitten"
          >
            {/* Tail */}
            <path
              className="pawly-tail"
              d="M185 185 C240 195 238 120 205 132"
              fill="none"
              stroke="#9B7AD8"
              strokeWidth="20"
              strokeLinecap="round"
            />

            {/* Ears */}
            <path
              d="M65 105 L70 35 Q73 20 87 39 L116 76 Z"
              fill="#B99AEF"
              stroke="#8060B5"
              strokeWidth="4"
            />

            <path
              d="M145 76 L175 39 Q190 20 193 35 L197 105 Z"
              fill="#B99AEF"
              stroke="#8060B5"
              strokeWidth="4"
            />

            {/* Inner ears */}
            <path
              d="M76 82 L80 51 L100 78 Z"
              fill="#F3B5D0"
            />

            <path
              d="M160 78 L182 51 L186 82 Z"
              fill="#F3B5D0"
            />

            {/* Body */}
            <ellipse
              cx="130"
              cy="190"
              rx="77"
              ry="59"
              fill="#B99AEF"
              stroke="#8060B5"
              strokeWidth="4"
            />

            {/* Face */}
            <circle
              cx="130"
              cy="115"
              r="77"
              fill="#CBB5F5"
              stroke="#8060B5"
              strokeWidth="4"
            />

            {/* Cheeks */}
            <ellipse
              cx="82"
              cy="133"
              rx="16"
              ry="9"
              fill="#F29FBD"
              opacity=".7"
            />

            <ellipse
              cx="178"
              cy="133"
              rx="16"
              ry="9"
              fill="#F29FBD"
              opacity=".7"
            />

            {/* Eyes */}
            {sleeping ? (
              <>
                <path
                  d="M91 110 Q101 120 111 110"
                  fill="none"
                  stroke="#49365E"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                <path
                  d="M149 110 Q159 120 169 110"
                  fill="none"
                  stroke="#49365E"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <g className="pawly-eyes">
                <ellipse
                  cx="101"
                  cy="108"
                  rx={excited ? "10" : "8"}
                  ry={excited ? "14" : "12"}
                  fill="#49365E"
                />

                <ellipse
                  cx="159"
                  cy="108"
                  rx={excited ? "10" : "8"}
                  ry={excited ? "14" : "12"}
                  fill="#49365E"
                />

                <circle
                  cx="104"
                  cy="104"
                  r="3"
                  fill="white"
                />

                <circle
                  cx="162"
                  cy="104"
                  r="3"
                  fill="white"
                />
              </g>
            )}

            {/* Nose */}
            <path
              d="M124 124 Q130 118 136 124 Q130 133 124 124"
              fill="#E98BAF"
            />

            {/* Mouth */}
            {sleeping ? (
              <path
                d="M125 138 Q130 143 135 138"
                fill="none"
                stroke="#49365E"
                strokeWidth="3"
                strokeLinecap="round"
              />
            ) : eating ? (
              <ellipse
                cx="130"
                cy="140"
                rx="7"
                ry="9"
                fill="#49365E"
              />
            ) : excited || beingPetted ? (
              <path
                d="M117 137 Q130 155 143 137"
                fill="none"
                stroke="#49365E"
                strokeWidth="3"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M130 131 Q124 140 117 135 M130 131 Q136 140 143 135"
                fill="none"
                stroke="#49365E"
                strokeWidth="3"
                strokeLinecap="round"
              />
            )}

            {/* Chest */}
            <ellipse
              cx="130"
              cy="188"
              rx="35"
              ry="39"
              fill="#E8DDFB"
            />

            {/* Paws */}
            <ellipse
              cx="93"
              cy="225"
              rx="20"
              ry="12"
              fill="#E8DDFB"
            />

            <ellipse
              cx="167"
              cy="225"
              rx="20"
              ry="12"
              fill="#E8DDFB"
            />

            {/* Collar */}
            <path
              d="M95 165 Q130 185 165 165"
              fill="none"
              stroke="#F08CB8"
              strokeWidth="8"
              strokeLinecap="round"
            />

            <circle
              cx="130"
              cy="177"
              r="8"
              fill="#FFD76A"
            />
          </svg>
        </div>

        {/* Action effect */}
        <span
          key={`effect-${actionVersion}`}
          className="absolute top-2 right-0 text-3xl animate-pulse"
        >
          {effect}
        </span>

        {/* Decorative heart */}
        <span className="absolute bottom-12 -left-4 text-2xl pawly-sparkle">
          💜
        </span>
      </div>

      {/* Pet name */}
      <h3 className="text-2xl font-black mt-2">
        Pawly
      </h3>

      {/* Current mood */}
      <p className="text-purple-500 text-sm mt-1">
        {mood}
      </p>

      {/* Reaction message */}
      <div className="bg-white/80 rounded-2xl px-5 py-3 mt-5 shadow-sm">
        <p className="text-sm font-semibold text-purple-700">
          "{reaction}"
        </p>
      </div>

      <p className="text-xs text-purple-400 mt-3">
        Your little work companion ♡
      </p>
    </div>
  );
}
