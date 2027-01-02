
import {
  PawPrint,
  Bell,
  Settings,
  Heart,
  Utensils,
  Zap,
  Smile,
  Gamepad2,
  Moon,
  Sparkles,
  Star,
  Flame,
  Sun,
  Coffee,
} from "lucide-react";

import {
  getUnlockedReward,
  getNextReward,
} from "./utils/rewards";

import { usePet } from "./hooks/usePet";
import type { PetAction } from "./types/pet";
import { PetCharacter } from "./components/PetCharacter";
import { FocusTimer } from "./components/FocusTimer";
import { TaskPlanner } from "./components/TaskPlanner";

import {
  getFriendshipStage,
  getFriendshipMessage,
} from "./utils/friendship";

function App() {
  const {
    pet,
    reaction,
    lastAction,
    actionVersion,
    canPerform,
    performAction,
    wakeUp,
  } = usePet();

  const friendshipStage = getFriendshipStage(pet.friendship);

  const friendshipMessage =
    getFriendshipMessage(friendshipStage);

  const unlockedReward = getUnlockedReward(pet.friendship);
const nextReward = getNextReward(pet.friendship);

    const stats = [
    {
      label: "Hunger",
      value: pet.hunger,
      icon: Utensils,
      color: "bg-orange-400",
    },
    {
      label: "Happiness",
      value: pet.happiness,
      icon: Heart,
      color: "bg-pink-400",
    },
    {
      label: "Energy",
      value: pet.energy,
      icon: Zap,
      color: "bg-yellow-400",
    },
    {
      label: "Friendship",
      value: pet.friendship,
      icon: Smile,
      color: "bg-purple-400",
    },
  ];

  const actions: {
    id: PetAction;
    label: string;
    icon: typeof Heart;
    color: string;
  }[] = [
    {
      id: "feed",
      label: "Feed",
      icon: Utensils,
      color: "bg-orange-100 text-orange-600",
    },
    {
      id: "pet",
      label: "Pet",
      icon: Heart,
      color: "bg-pink-100 text-pink-600",
    },
    {
      id: "play",
      label: "Play",
      icon: Gamepad2,
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: "rest",
      label: "Rest",
      icon: Moon,
      color: "bg-indigo-100 text-indigo-600",
    },
  ];

  const energyLow = pet.energy <= 25 && !pet.isSleeping;
  const hungerHigh = pet.hunger >= 75;

  return (
    <main className="min-h-screen bg-[#f7f3ff] text-[#302744] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* NAVBAR */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-purple-600 p-3 rounded-2xl text-white">
              <PawPrint size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-tight">
                pawly<span className="text-purple-600">.</span>
              </h1>

              <p className="text-xs text-purple-400">
                Your little work companion
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              aria-label="Notifications"
              className="p-3 bg-white rounded-xl shadow-sm hover:bg-purple-50 transition"
            >
              <Bell size={19} />
            </button>

            <button
              aria-label="Settings"
              className="p-3 bg-white rounded-xl shadow-sm hover:bg-purple-50 transition"
            >
              <Settings size={19} />
            </button>
          </div>
        </header>

        {/* WELCOME */}
        <section className="mb-7">
          <p className="text-purple-500 font-semibold text-sm">
            YOUR LITTLE CORNER OF HAPPINESS ✨
          </p>

          <h2 className="text-3xl md:text-4xl font-black mt-2">
            Welcome back, human!
          </h2>

          <p className="text-gray-500 mt-2">
            Pawly has been waiting for you.
          </p>
        </section>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* PET ROOM */}
          <section className="lg:col-span-2 bg-gradient-to-br from-[#e9ddff] via-[#f2eaff] to-[#dedaff] rounded-[2rem] p-6 md:p-10 min-h-[430px] relative overflow-hidden shadow-sm">

            {/* DECORATIONS */}
            <div className="absolute top-8 left-10 text-yellow-400">
              <Star size={25} fill="currentColor" />
            </div>

            <div className="absolute top-20 right-16 text-purple-300">
              <Sparkles size={25} />
            </div>

            <div className="absolute bottom-10 left-16 text-white">
              <Sparkles size={20} />
            </div>

            {/* ROOM HEADER */}
            <div className="flex justify-between items-start relative z-10">
              <div>
                <span className="bg-white/70 text-purple-600 text-xs font-bold px-4 py-2 rounded-full">
                  <Flame size={12} className="inline mr-1" />
                  LEVEL {pet.level}
                </span>

                <h3 className="text-xl font-bold mt-4">
                  Pawly's Room
                </h3>

                <p className="text-purple-500 text-sm">
                  A cozy little place.
                </p>
              </div>

              <span className="bg-white/60 rounded-full px-3 py-2 text-sm">
                {pet.isSleeping ? "🌙 Dreamy night" : "☀️ Cozy day"}
              </span>
            </div>

            {/* PET CHARACTER */}
            <div className="relative z-10">
             <PetCharacter
  mood={pet.mood}
  reaction={reaction}
  action={lastAction}
  actionVersion={actionVersion}
  isSleeping={pet.isSleeping}
  accessory={unlockedReward.accessory}
/>
            </div>

            {/* SLEEPING STATUS */}
            {pet.isSleeping && (
              <div className="relative z-20 flex justify-center mt-2">
                <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-bold">
                  <Moon size={15} className="inline mr-2" />
                  Pawly is sleeping...
                </span>
              </div>
            )}

            {/* FLOOR */}
            <div className="absolute bottom-0 left-0 right-0 h-5 bg-purple-200/60" />
          </section>

          {/* PET STATS */}
          <section className="bg-white rounded-[2rem] p-6 shadow-sm">

            <div className="flex justify-between items-center mb-7">
              <h3 className="font-black text-xl">
                Pet Status
              </h3>

              <span className="text-xs text-purple-400">
                LIVE STATS
              </span>
            </div>

            {/* FRIENDSHIP CARD */}
            <div className="rounded-3xl border border-pink-100 bg-gradient-to-br from-pink-50 to-purple-50 p-5 shadow-sm mb-7">

              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-pink-500" />

                  <h3 className="font-bold text-gray-800">
                    Friendship
                  </h3>
                </div>

                <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-bold text-pink-600">
                  {friendshipStage}
                </span>
              </div>

              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  Your bond with Pawly
                </span>

                <span className="font-bold text-pink-600">
                  {pet.friendship}/100
                </span>
              </div>

              <div
                className="h-3 overflow-hidden rounded-full bg-pink-100"
                role="progressbar"
                aria-label="Friendship"
                aria-valuenow={pet.friendship}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-400 transition-all duration-500"
                  style={{ width: `${pet.friendship}%` }}
                />
              </div>

              <p className="mt-3 text-sm text-gray-500">
                {friendshipMessage}
              </p>
            </div>
          {/* FRIENDSHIP REWARDS */}
<div className="rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 to-pink-50 p-5 mb-7">

  <div className="flex items-center gap-2 mb-4">
    <span className="text-2xl">🎁</span>
    <h3 className="font-bold text-gray-800">
      Friendship Rewards
    </h3>
  </div>

  <div className="flex items-center gap-3">
    <div className="bg-white rounded-2xl p-3 text-3xl shadow-sm">
      {unlockedReward.accessory === "none"
        ? "🐱"
        : unlockedReward.accessory === "pink-bow"
          ? "🎀"
          : unlockedReward.accessory === "purple-collar"
            ? "💜"
            : "👑"}
    </div>

    <div>
      <p className="font-bold text-purple-800">
        {unlockedReward.name}
      </p>
      <p className="text-xs text-gray-500 mt-1">
        {unlockedReward.description}
      </p>
    </div>
  </div>

  {nextReward ? (
    <div className="mt-4 border-t border-purple-100 pt-3">
      <p className="text-xs font-bold text-purple-600">
        NEXT REWARD: {nextReward.name}
      </p>
      <p className="text-xs text-gray-500 mt-1">
        {nextReward.friendshipRequired - pet.friendship} more friendship points to unlock!
      </p>
    </div>
  ) : (
    <p className="mt-4 text-sm font-bold text-purple-600">
      ✨ All friendship rewards unlocked!
    </p>
  )}
</div>

            {/* INDIVIDUAL STATS */}
            <div className="space-y-7">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div key={stat.label}>
                    <div className="flex justify-between mb-2">
                      <span className="flex gap-2 items-center text-sm font-semibold">
                        <Icon size={17} className="text-purple-500" />
                        {stat.label}
                      </span>

                      <span className="text-sm font-bold text-gray-500">
                        {stat.value}%
                      </span>
                    </div>

                    <div
                      className="h-3 bg-gray-100 rounded-full overflow-hidden"
                      role="progressbar"
                      aria-label={stat.label}
                      aria-valuenow={stat.value}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${stat.color}`}
                        style={{ width: `${stat.value}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* EXPERIENCE */}
            <div className="mt-9 bg-purple-50 rounded-2xl p-4">
              <div className="flex justify-between text-sm font-bold mb-2">
                <span>⭐ Experience</span>
                <span>{pet.experience}/100 XP</span>
              </div>

              <div
                className="h-2 bg-purple-100 rounded-full overflow-hidden"
                role="progressbar"
                aria-label="Experience"
                aria-valuenow={pet.experience}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${pet.experience}%` }}
                />
              </div>

              <p className="text-xs text-purple-400 mt-3">
                Keep spending time together to level up!
              </p>
            </div>
          </section>
        </div>

        {/* PET SUGGESTIONS */}
        {(energyLow || hungerHigh) && !pet.isSleeping && (
          <section className="mt-6 bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-center gap-3">
            <Coffee className="text-amber-600 shrink-0" size={22} />

            <div>
              <p className="font-bold text-amber-900 text-sm">
                Pawly needs a little attention!
              </p>

              <p className="text-amber-700 text-sm mt-1">
                {energyLow && hungerHigh
                  ? "Pawly is hungry and tired. A snack and some rest would help!"
                  : energyLow
                    ? "Pawly is getting tired. Maybe it's time for a nap?"
                    : "Pawly is getting hungry. A little snack would make its day!"}
              </p>
            </div>
          </section>
        )}

        {/* PET ACTIONS */}
        <section className="mt-6 bg-white rounded-[2rem] p-6 shadow-sm">

          <div className="mb-5">
            <h3 className="text-xl font-black">
              Spend time with Pawly
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              Little moments make the biggest friendships.
            </p>
          </div>

          {pet.isSleeping ? (
            <div className="flex flex-col items-center gap-4 py-4">
              <p className="text-indigo-500 font-medium text-sm">
                Pawly is dreaming. Let your little friend rest!
              </p>

              <button
                onClick={wakeUp}
                className="flex items-center gap-2 bg-amber-300 text-purple-950 rounded-2xl px-8 py-4 font-bold hover:bg-amber-200 active:scale-95 transition"
              >
                <Sun size={21} />
                Wake Up Pawly
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {actions.map((action) => {
                const Icon = action.icon;
                const available = canPerform(action.id);

                return (
                  <button
                    key={action.id}
                    onClick={() => performAction(action.id)}
                    disabled={!available}
                    className={`${action.color} rounded-2xl p-5 flex flex-col items-center gap-3 hover:scale-[1.03] active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100`}
                  >
                    <Icon size={26} />

                    <span className="font-bold">
                      {action.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>
<FocusTimer />
<TaskPlanner />
        {/* FOOTER */}
        <footer className="text-center py-8 text-purple-400 text-xs">
          <p>
            Made with 💜 for you and your little companion.
          </p>

          <p className="mt-1">
            PAWLY AI · VERSION 0.1
          </p>
        </footer>

      </div>
    </main>
  );
}

export default App;
