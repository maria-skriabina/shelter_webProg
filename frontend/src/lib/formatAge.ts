function getWord(
  number: number,
  forms: [string, string, string]
): string {
  const lastTwo = number % 100;
  const last = number % 10;

  if (lastTwo >= 11 && lastTwo <= 14) {
    return forms[2];
  }

  if (last === 1) {
    return forms[0];
  }

  if (last >= 2 && last <= 4) {
    return forms[1];
  }

  return forms[2];
}

export function formatAge(ageMonths: number): string {
  if (ageMonths === 0) {
    return "Меньше месяца";
  }

  const years = Math.floor(ageMonths / 12);
  const months = ageMonths % 12;

  const parts: string[] = [];

  if (years > 0) {
    parts.push(
      `${years} ${getWord(years, ["год", "года", "лет"])}`
    );
  }

  if (months > 0) {
    parts.push(
      `${months} ${getWord(months, ["месяц", "месяца", "месяцев"])}`
    );
  }

  return parts.join(" ");
}