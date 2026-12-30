
export type PawlyAccessory =
  | "none"
  | "pink-bow"
  | "purple-collar"
  | "golden-crown";

export interface FriendshipReward {
  friendshipRequired: number;
  accessory: PawlyAccessory;
  name: string;
  description: string;
}

export const friendshipRewards: FriendshipReward[] = [
  {
    friendshipRequired: 0,
    accessory: "none",
    name: "Little Pawly",
    description: "Your friendship journey begins!",
  },
  {
    friendshipRequired: 25,
    accessory: "pink-bow",
    name: "Pink Bow",
    description: "A cute little bow for your growing bond!",
  },
  {
    friendshipRequired: 50,
    accessory: "purple-collar",
    name: "Purple Collar",
    description: "A special collar for best friends!",
  },
  {
    friendshipRequired: 75,
    accessory: "golden-crown",
    name: "Golden Crown",
    description: "The ultimate reward for your special bond!",
  },
];

export function getUnlockedReward(
  friendship: number
): FriendshipReward {
  const unlockedRewards = friendshipRewards.filter(
    (reward) => friendship >= reward.friendshipRequired
  );

  return unlockedRewards[unlockedRewards.length - 1];
}

export function getNextReward(
  friendship: number
): FriendshipReward | null {
  return (
    friendshipRewards.find(
      (reward) => friendship < reward.friendshipRequired
    ) ?? null
  );
}
