const API_BASE_URL = "/api"; // Utilisez le proxy maintenant

// Fonction utilitaire pour les requêtes authentifiées
const authFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem("authToken");

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    // Gérer l'expiration du token ici
    localStorage.removeItem("authToken");
    window.location.href = "/login";
    throw new Error("Session expirée, veuillez vous reconnecter");
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Échec de la requête");
  }

  return response.json();
};

// Authentification
export const login = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/login.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
    credentials: "include", // Important pour les cookies/sessions
  });
  if (response.token) {
    localStorage.setItem("authToken", response.token);
    localStorage.setItem("user", JSON.stringify(response.user));
  }

  return response;
};

export const logout = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("user");
};

// Services
export const getServices = async () => {
  return authFetch("services.php");
};

// Réservations
export const createReservation = async (reservationData) => {
  return authFetch("reservation.php", {
    method: "POST",
    body: JSON.stringify(reservationData),
  });
};

export const getUserReservations = async () => {
  return authFetch("reservation.php?action=list");
};

export const deleteReservation = async (reservationId) => {
  return authFetch("reservation.php", {
    method: "DELETE",
    body: JSON.stringify({ reservation_id: reservationId }),
  });
};

// Paiements
export const processPayment = async (paymentData) => {
  return authFetch("payment.php", {
    method: "POST",
    body: JSON.stringify(paymentData),
  });
};

// Fonction utilitaire pour obtenir l'utilisateur courant
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};
