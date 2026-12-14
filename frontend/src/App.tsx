import './App.css'
import { useState } from "react";
import {
  PawPrint, Bell, Settings, Heart, Utensils,
  Zap, Smile, Gamepad2, Moon, Sparkles,
  Coffee, Star, Flame
} from "lucide-react";
import type { PetState, PetAction } from "./types/pet";

const initialPet: PetState = {
  name: "Pawly",
  species: "cat",
  hunger: 35,
  happiness: 85,
  energy: 90,
  friendship: 45,
  level: 1,
  experience: 20,
  mood: "Ready to spend time with you!"
};

function App() {
  const [pet, setPet] = useState<PetState>(initialPet);
  const [reaction, setReaction] = useState("Purr... you're finally here! 🐾");

  const updatePet = (action: PetAction) => {
    const changes: Record<PetAction, Partial<PetState>> = {
      feed: {
        hunger: -20,
        happiness: 5,
        experience: 5,
        mood: "Yummy! That was delicious!"
      },
      pet: {
        happiness: 10,
        friendship: 10,
        experience: 5,
        mood: "Feeling loved!"
      },
      play: {
        happiness: 15,
        energy: -20,
        friendship: 8,
        experience: 10,
        mood: "That was so much fun!"
      },
      rest: {
        energy: 25,
        mood: "A little nap sounds perfect..."
      }
    };

    const messages: Record<PetAction, string> = {
      feed: "Mmm! My favourite snack! 🍎",
      pet: "Purrrrr... I love you! ❤️",
      play: "Catch me if you can! 🎾",
      rest: "Wake me up when it's snack time... 😴"
    };

    setPet((previous) => {
      const change = changes[action];
      const next = { ...previous, ...change };

      for (const key of [
        "hunger", "happiness", "energy", "friendship"
      ] as const) {
        const value = next[key];
        next[key] = Math.max(0, Math.min(100, value));
      }

      const xp = previous.experience + (change.experience ?? 0);

      if (xp >= 100) {
        next.level = previous.level + 1;
        next.experience = xp - 100;
      } else {
        next.experience = xp;
      }

      return next;
    });

    setReaction(messages[action]);
  };

  const stats = [
    { label: "Hunger", value: pet.hunger, icon: Utensils, color: "bg-orange-400" },
    { label: "Happiness", value: pet.happiness, icon: Heart, color: "bg-pink-400" },
    { label: "Energy", value: pet.energy, icon: Zap, color: "bg-yellow-400" },
    { label: "Friendship", value: pet.friendship, icon: Smile, color: "bg-purple-400" }
  ];

  const actions: {
    id: PetAction;
    label: string;
    icon: typeof Heart;
    color: string;
  }[] = [
    { id: "feed", label: "Feed", icon: Utensils, color: "bg-orange-100 text-orange-600" },
    { id: "pet", label: "Pet", icon: Heart, color: "bg-pink-100 text-pink-600" },
    { id: "play", label: "Play", icon: Gamepad2, color: "bg-purple-100 text-purple-600" },
    { id: "rest", label: "Rest", icon: Moon, color: "bg-indigo-100 text-indigo-600" }
  ];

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
              <h1 className="text-2xl font-black tracking-tight">pawly<span className="text-purple-600">.</span></h1>
              <p className="text-xs text-purple-400">Your little work companion</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="p-3 bg-white rounded-xl shadow-sm hover:bg-purple-50">
              <Bell size={19} />
            </button>
            <button className="p-3 bg-white rounded-xl shadow-sm hover:bg-purple-50">
              <Settings size={19} />
            </button>
          </div>
        </header>

        {/* WELCOME */}
        <section className="mb-7">
          <p className="text-purple-500 font-semibold text-sm">YOUR LITTLE CORNER OF HAPPINESS ✨</p>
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

            <div className="absolute top-8 left-10 text-yellow-400">
              <Star size={25} fill="currentColor" />
            </div>
            <div className="absolute top-20 right-16 text-purple-300">
              <Sparkles size={25} />
            </div>
            <div className="absolute bottom-10 left-16 text-white">
              <Sparkles size={20} />
            </div>

            <div className="flex justify-between items-start relative z-10">
              <div>
                <span className="bg-white/70 text-purple-600 text-xs font-bold px-4 py-2 rounded-full">
                  <Flame size={12} className="inline mr-1" />
                  LEVEL {pet.level}
                </span>
                <h3 className="text-xl font-bold mt-4">Pawly's Room</h3>
                <p className="text-purple-500 text-sm">A cozy little place.</p>
              </div>

              <span className="bg-white/60 rounded-full px-3 py-2 text-sm">
                ☀️ Cozy day
              </span>
            </div>

            {/* CHARACTER */}
            <div className="flex flex-col items-center justify-center py-8 relative z-10">
              <div className="text-9xl md:text-[140px] animate-bounce [animation-duration:3s] select-none drop-shadow-xl">
                🐈
              </div>

              <h3 className="text-2xl font-black mt-2">{pet.name}</h3>
              <p className="text-purple-500 text-sm mt-1">
                {pet.mood}
              </p>

              <div className="bg-white/80 rounded-2xl px-5 py-3 mt-5 shadow-sm">
                <p className="text-sm font-semibold text-purple-700">
                  "{reaction}"
                </p>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-5 bg-purple-200/60" />
          </section>

          {/* STATS */}
          <section className="bg-white rounded-[2rem] p-6 shadow-sm">
            <div className="flex justify-between items-center mb-7">
              <h3 className="font-black text-xl">Pet Status</h3>
              <span className="text-xs text-purple-400">LIVE STATS</span>
            </div>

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

                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${stat.color}`}
                        style={{ width: `${stat.value}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 bg-purple-50 rounded-2xl p-4">
              <div className="flex justify-between text-sm font-bold mb-2">
                <span>⭐ Experience</span>
                <span>{pet.experience}/100 XP</span>
              </div>
              <div className="h-2 bg-purple-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-500 rounded-full transition-all"
                  style={{ width: `${pet.experience}%` }}
                />
              </div>
              <p className="text-xs text-purple-400 mt-3">
                Keep spending time together to level up!
              </p>
            </div>
          </section>
        </div>

        {/* ACTIONS */}
        <section className="mt-6 bg-white rounded-[2rem] p-6 shadow-sm">
          <div className="mb-5">
            <h3 className="text-xl font-black">Spend time with Pawly</h3>
            <p className="text-sm text-gray-400 mt-1">
              Little moments make the biggest friendships.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={() => updatePet(action.id)}
                  className={`${action.color} rounded-2xl p-5 flex flex-col items-center gap-3 hover:scale-[1.03] active:scale-95 transition-all`}
                >
                  <Icon size={26} />
                  <span className="font-bold">{action.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="text-center py-8 text-purple-400 text-xs">
          <p>Made with 💜 for you and your little companion.</p>
          <p className="mt-1">PAWLY AI · VERSION 0.1</p>
        </footer>

      </div>
    </main>
  );
}

export default App;
