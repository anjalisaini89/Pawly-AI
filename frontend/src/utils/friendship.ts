export type FriendshipStage =
  | "New Friend"
  | "Growing Buddy"
  | "Best Friend"
  | "Soulmate";

export function getFriendshipStage(
  friendship: number
): FriendshipStage {
  if (friendship >= 75) return "Soulmate";
  if (friendship >= 50) return "Best Friend";
  if (friendship >= 25) return "Growing Buddy";

  return "New Friend";
}

export function getFriendshipMessage(
  stage: FriendshipStage
): string {
  switch (stage) {
    case "New Friend":
      return "You're just getting to know each other!";

    case "Growing Buddy":
      return "Pawly is starting to trust you!";

    case "Best Friend":
      return "You and Pawly are best friends!";

    case "Soulmate":
      return "Your bond is truly special! 💜";
  }
}