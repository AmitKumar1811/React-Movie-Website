const PROFILE_KEY = "pvr_prime_active_profile";
const TICKETS_KEY = "pvr_prime_tickets";

export const PROFILES = [
  { id: "amit", name: "Amit", avatar: "A", color: "#e50914", isKids: false },
  { id: "guest", name: "Guest", avatar: "G", color: "#00a8e1", isKids: false },
  { id: "kids", name: "Kids", avatar: "K", color: "#22c55e", isKids: true },
];

export const getActiveProfile = () => {
  try {
    const id = localStorage.getItem(PROFILE_KEY) || "amit";
    return PROFILES.find((p) => p.id === id) || PROFILES[0];
  } catch {
    return PROFILES[0];
  }
};

export const setActiveProfile = (id) => {
  localStorage.setItem(PROFILE_KEY, id);
  window.dispatchEvent(new Event("profile-updated"));
};

export const getBookedTickets = () => {
  try {
    const raw = localStorage.getItem(TICKETS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveBookedTicket = (ticket) => {
  const list = getBookedTickets();
  const updated = [ticket, ...list].slice(0, 20);
  localStorage.setItem(TICKETS_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event("tickets-updated"));
};
