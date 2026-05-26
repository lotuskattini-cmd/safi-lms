export function cn(...inputs: (string | false | undefined | null)[]) {
  return inputs.filter(Boolean).join(" ");
}

export function getDifficultyColor(difficulty: string) {
  switch (difficulty) {
    case "beginner":
      return "bg-turquoise/20 text-turquoise-dark";
    case "intermediate":
      return "bg-gold/20 text-chocolate";
    case "advanced":
      return "bg-chocolate/15 text-chocolate";
    default:
      return "bg-gray-100 text-gray-600";
  }
}
