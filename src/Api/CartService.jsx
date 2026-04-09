// Fonctions pour le panier
export const fetchCartItems = async () => {
    try {
      const response = await fetch('https://kayanmarrakech.com/reservation_handler.php');
      const data = await response.json();
      return data.reservations || [];
    } catch (error) {
      console.error("Error fetching cart items:", error);
      return [];
    }
  };
  
  export const removeFromCart = async (reservationId) => {
    try {
      const response = await fetch('https://kayanmarrakech.com/reservation_handler.php', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reservation_id: reservationId })
      });
      
      const result = await response.json();
      return result.status === "success";
    } catch (error) {
      console.error("Error removing item:", error);
      return false;
    }
  };
  
  export const payReservation = async (reservationId) => {
    try {
      const response = await fetch('https://kayanmarrakech.com/reservation_handler.php', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reservation_id: reservationId })
      });
      
      const result = await response.json();
      return result;
    } 
    catch (error) {
      console.error("Error processing payment:", error);
      return { status: "error", message: "Payment failed" };
    }
  };
  
  export const payAllCart = async (reservationIds) => {
    try {
      const results = await Promise.all(
        reservationIds.map(id => payReservation(id))
      );
      
      const allSuccess = results.every(r => r.status === "success");
      return {
        status: allSuccess ? "success" : "partial",
        results
      };
    } catch (error) {
      console.error("Error processing payments:", error);
      return { status: "error", message: "Payment processing failed" };
    }
  };