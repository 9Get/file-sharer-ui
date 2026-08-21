export const getInitials = (username: string): string => {
  if (!username) return "U";

  const trimmed = username.trim();
  const parts = trimmed.split(/\s+/);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  } else {
    return trimmed.slice(0, 2).toUpperCase();
  }
};
