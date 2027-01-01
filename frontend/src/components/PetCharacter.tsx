
import type { PetAction, PetMood } from "../types/pet";
import type { PawlyAccessory } from "../utils/rewards";

interface PetCharacterProps {
  mood: PetMood;
  reaction: string;
  action: PetAction | null;
  actionVersion: number;
  isSleeping: boolean;
  accessory: PawlyAccessory;
}

export function PetCharacter({
  mood,
  reaction,
  action,
  actionVersion,
  isSleeping,
  accessory,
}: PetCharacterProps) {
  const sleeping = isSleeping;
  const hungry = mood === "hungry";
  const sad = mood === "sad";
  const excited = mood === "excited" || action === "play";
  const eating = action === "feed";
  const beingPetted = action === "pet";

  const animationClass =
    action === "feed"
      ? "pawly-feed"
      : action === "pet"
        ? "pawly-pet"
        : action === "play"
          ? "pawly-play"
          : action === "rest"
            ? "pawly-rest"
            : "pawly-idle";

  const moodLabel: Record<PetMood, string> = {
    happy: "Happy",
    hungry: "Hungry",
    sleepy: "Feeling tired",
    sad: "Feeling lonely",
    excited: "Excited",
    content: "Content",
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        key={actionVersion}
        className={`relative ${animationClass}`}
      >
        <svg
          viewBox="0 0 300 300"
          className="h-64 w-64 overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Tail */}
          <path
            className="pawly-tail"
            d="M205 215 Q270 220 255 165 Q248 140 270 145"
            fill="none"
            stroke="#A78BFA"
            strokeWidth="19"
            strokeLinecap="round"
          />

          {/* Ears */}
          <path
            d="M72 112 L65 35 Q65 20 82 37 L125 78 Z"
            fill="#C4B5FD"
          />

          <path
            d="M228 112 L235 35 Q235 20 218 37 L175 78 Z"
            fill="#C4B5FD"
          />

          <path
            d="M79 91 L76 52 L105 82 Z"
            fill="#F9A8D4"
          />

          <path
            d="M221 91 L224 52 L195 82 Z"
            fill="#F9A8D4"
          />

          {/* Body */}
          <ellipse
            cx="150"
            cy="205"
            rx="83"
            ry="72"
            fill="#C4B5FD"
          />

          {/* Face */}
          <ellipse
            cx="150"
            cy="130"
            rx="91"
            ry="78"
            fill="#DDD6FE"
          />

          {/* Pink bow */}
          {accessory === "pink-bow" && (
            <g>
              <path
                d="M91 76 Q65 48 59 76 Q65 100 91 84"
                fill="#EC4899"
                stroke="#BE185D"
                strokeWidth="2"
              />

              <path
                d="M91 76 Q117 48 123 76 Q117 100 91 84"
                fill="#F472B6"
                stroke="#BE185D"
                strokeWidth="2"
              />

              <circle
                cx="91"
                cy="80"
                r="7"
                fill="#FDE68A"
              />
            </g>
          )}

          {/* Golden crown */}
          {accessory === "golden-crown" && (
            <g>
              <path
                d="M103 65 L108 29 L132 50 L150 17 L168 50 L192 29 L197 65 Z"
                fill="#FACC15"
                stroke="#CA8A04"
                strokeWidth="3"
                strokeLinejoin="round"
              />

              <rect
                x="103"
                y="62"
                width="94"
                height="13"
                rx="4"
                fill="#FBBF24"
                stroke="#CA8A04"
                strokeWidth="2"
              />

              <circle cx="150" cy="39" r="5" fill="#EC4899" />
              <circle cx="116" cy="61" r="4" fill="#60A5FA" />
              <circle cx="184" cy="61" r="4" fill="#60A5FA" />
            </g>
          )}

          {/* Cheeks */}
          <ellipse
            cx="91"
            cy="151"
            rx="17"
            ry="9"
            fill="#F9A8D4"
            opacity={sad ? "0.2" : "0.65"}
          />

          <ellipse
            cx="209"
            cy="151"
            rx="17"
            ry="9"
            fill="#F9A8D4"
            opacity={sad ? "0.2" : "0.65"}
          />

          {/* Eyes */}
          <g className="pawly-eyes">
            {sleeping ? (
              <>
                <path
                  d="M105 124 Q120 136 135 124"
                  fill="none"
                  stroke="#5B477E"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                <path
                  d="M165 124 Q180 136 195 124"
                  fill="none"
                  stroke="#5B477E"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </>
            ) : sad ? (
              <>
                <path
                  d="M105 130 Q120 114 135 130"
                  fill="none"
                  stroke="#5B477E"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                <path
                  d="M165 130 Q180 114 195 130"
                  fill="none"
                  stroke="#5B477E"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <ellipse
                  cx="120"
                  cy="125"
                  rx="8"
                  ry={excited ? "13" : "10"}
                  fill="#5B477E"
                />

                <ellipse
                  cx="180"
                  cy="125"
                  rx="8"
                  ry={excited ? "13" : "10"}
                  fill="#5B477E"
                />

                <circle cx="123" cy="121" r="3" fill="white" />
                <circle cx="183" cy="121" r="3" fill="white" />
              </>
            )}
          </g>

          {/* Nose */}
          <path
            d="M144 145 Q150 139 156 145 Q150 154 144 145"
            fill="#EC4899"
          />

          {/* Mouth */}
          {sad ? (
            <path
              d="M133 169 Q150 155 167 169"
              fill="none"
              stroke="#5B477E"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M133 160 Q141 171 150 160 Q159 171 167 160"
              fill="none"
              stroke="#5B477E"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )}

          {/* Hungry indicator */}
          {hungry && !sleeping && (
            <text x="213" y="65" fontSize="27">
              🍎
            </text>
          )}

          {/* Sleep indicator */}
          {sleeping && (
            <text x="215" y="65" fontSize="27">
              Z
            </text>
          )}

          {/* Excited hearts */}
          {(excited || beingPetted) && (
            <>
              <text
                x="40"
                y="80"
                fontSize="22"
                className="pawly-sparkle"
              >
                ♥
              </text>

              <text
                x="230"
                y="105"
                fontSize="17"
                className="pawly-sparkle"
              >
                ♥
              </text>
            </>
          )}

          {/* Food reaction */}
          {eating && (
            <text x="210" y="65" fontSize="24">
              ✨
            </text>
          )}

          {/* Chest */}
          <ellipse
            cx="150"
            cy="218"
            rx="38"
            ry="43"
            fill="#EDE9FE"
          />

          {/* Paws */}
          <ellipse
            cx="105"
            cy="260"
            rx="25"
            ry="13"
            fill="#A78BFA"
          />

          <ellipse
            cx="195"
            cy="260"
            rx="25"
            ry="13"
            fill="#A78BFA"
          />

          {/* Collar */}
          <path
            d="M112 192 Q150 210 188 192"
            fill="none"
            stroke={
              accessory === "purple-collar" ||
              accessory === "golden-crown"
                ? "#8B5CF6"
                : "#F472B6"
            }
            strokeWidth="9"
            strokeLinecap="round"
          />

          {/* Collar pendant */}
          <circle
            cx="150"
            cy="205"
            r="8"
            fill={
              accessory === "golden-crown"
                ? "#FACC15"
                : "#FDE68A"
            }
          />
        </svg>
      </div>

      {/* Mood and reaction */}
      <div className="text-center">
        <p className="text-lg font-bold text-purple-900">
          Pawly
        </p>

        <p className="text-sm font-medium text-purple-500">
          {moodLabel[mood] ?? "Feeling good"}
        </p>

        <p className="mt-2 text-sm text-purple-700">
          {reaction}
        </p>
      </div>
    </div>
  );
}
