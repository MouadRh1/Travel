const API_BASE_URL = 'http://localhost/backend-travel';

export const getServices = async () => {
    const response = await fetch(`${API_BASE_URL}/services.php`);
    if (!response.ok) throw new Error('Failed to fetch services');
    return await response.json();
};

export const createReservation = async (reservationData) => {
    const response = await fetch(`${API_BASE_URL}/reservation.php`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(reservationData),
    });
    if (!response.ok) throw new Error('Failed to create reservation');
    return await response.json();
};

export const deleteReservation = async (reservationId) => {
    const response = await fetch(`${API_BASE_URL}/reservation.php`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reservation_id: reservationId }),
    });
    if (!response.ok) throw new Error('Failed to delete reservation');
    return await response.json();
};

export const processPayment = async (paymentData) => {
    const response = await fetch(`${API_BASE_URL}/payment.php`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
    });
    if (!response.ok) throw new Error('Payment failed');
    return await response.json();
};

export const getUserReservations = async (userId) => {
    const response = await fetch(`${API_BASE_URL}/reservation.php?user_id=${userId}`);
    if (!response.ok) throw new Error('Failed to fetch user reservations');
    return await response.json();
};