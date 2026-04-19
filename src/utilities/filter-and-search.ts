export const filterByStatus = <T>(
  items: T[],
  value: string,
  key: keyof T
): T[] => {
  if (value) {
    const lowerCaseValue = value.toLowerCase();
    return items.filter(
      (item) =>
        typeof item[key] === "string" &&
        item[key].toLowerCase().includes(lowerCaseValue)
    );
  }
  return items;
};

export const filterBySearch = <T>(
  items: T[],
  value: string,
  keys: Array<keyof T>
): T[] => {
  if (value) {
    const lowerCaseValue = value.toLowerCase();
    return items.filter((item) =>
      keys.some(
        (key) =>
          item[key] &&
          typeof item[key] === "string" &&
          item[key].toLowerCase().includes(lowerCaseValue)
      )
    );
  }
  return items;
};
