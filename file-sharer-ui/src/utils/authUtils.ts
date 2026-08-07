import { useAuthStore } from "../store/authStore";

export const getCurrentUsername = (): string => {
  const token = useAuthStore.getState().token;

  if (!token) return "Username";

  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join(""),
    );

    const decoded = JSON.parse(jsonPayload);
    const nameKey = Object.keys(decoded).find(
      (key) => key.endsWith("name") || key.endsWith("email"),
    );
    
    return nameKey ? decoded[nameKey] : "User";
  } catch (error) {
    console.error("Failed to decode token", error);
    return "User";
  }
};
