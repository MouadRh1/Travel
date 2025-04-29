import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import { useCart } from "../../Context/CartContext";

function ReservationForm({ service }) {
  const { addToCart, cartItems } = useCart();
  const [alreadyInCart, setAlreadyInCart] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    adults: 1,
    kids0_12: 0,
    kids13_17: 0,
    time: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!formData.date || !formData.time) {
      alert("Please select date and time");
      return;
    }

    // Vérification et normalisation de l'ID
    const serviceId = service.id || service.ID;
    if (!serviceId) {
      console.error("Service ID is missing!", service);
      alert("Error: Invalid service selected");
      return;
    }

    try {
      console.log("Sending booking data:", {
        service_id: serviceId,
        service_name: service.title,
        bookingDetails: formData,
      });

      const response = await fetch(
        "https://kayanmarrakech.com/add_reservation.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            service_id: parseInt(serviceId), // S'assurer que c'est un nombre
            service_name: service.title,
            bookingDetails: formData,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to save reservation");
      }

      // Création de l'élément de réservation pour le panier
      const bookingItem = {
        ...service,
        bookingDetails: formData,
        id: `${serviceId}-${formData.date}-${formData.time}`,
        reservation_id: result.reservation_id, // Ajout de l'ID de réservation
      };

      // Vérification si déjà dans le panier
      const exists = cartItems.some(
        (item) => item.id === bookingItem.id && item.status === "pending"
      );

      if (exists) {
        setAlreadyInCart(true);
        setTimeout(() => setAlreadyInCart(false), 3000);
      } else {
        await addToCart(bookingItem);
        setBookingSuccess(true);
        setTimeout(() => setBookingSuccess(false), 3000);
      }
    } catch (err) {
      console.error("Booking error:", err);
      alert("Booking error: " + err.message);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleBooking}
      className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-100 relative"
    >
      {/* Notification d'ajout au panier */}
      {alreadyInCart && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute -top-4 left-0 right-0 mx-auto w-max bg-amber-100 border border-amber-400 text-amber-700 px-4 py-2 rounded flex items-center gap-2"
        >
          <AlertCircle size={18} />
          <span>This booking is already in your cart</span>
        </motion.div>
      )}

      {bookingSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute -top-4 left-0 right-0 mx-auto w-max bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded flex items-center gap-2"
        >
          <CheckCircle size={18} />
          <span>Booking added to cart!</span>
        </motion.div>
      )}

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-2xl font-bold text-gray-800 mb-2 text-center"
      >
        Make a Reservation
      </motion.h1>

      {/* Date Picker */}
      <div className="mb-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Date
        </label>
        <motion.div whileHover={{ scale: 1.01 }} className="relative">
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
            required
          />
        </motion.div>
      </div>

      {/* Adults Selector */}
      <div className="mb-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Adults
        </label>
        <motion.div whileHover={{ scale: 1.01 }} className="relative">
          <select
            name="adults"
            value={formData.adults}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 appearance-none bg-white"
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num} adult{num > 1 ? "s" : ""}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg
              className="fill-current h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
            >
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Kids Selectors */}
      <div className="mb-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Children
        </label>
        <div className="space-y-3">
          {[
            { label: "Ages 0-12", name: "kids0_12" },
            { label: "Ages 13-17", name: "kids13_17" },
          ].map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="flex items-center justify-between"
            >
              <span className="text-sm text-gray-600">{group.label}</span>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    if (formData[group.name] > 0) {
                      setFormData((prev) => ({
                        ...prev,
                        [group.name]: prev[group.name] - 1,
                      }));
                    }
                  }}
                  className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition"
                >
                  -
                </button>
                <span className="w-8 text-center">{formData[group.name]}</span>
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      [group.name]: prev[group.name] + 1,
                    }));
                  }}
                  className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition"
                >
                  +
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Time Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Time
        </label>
        <motion.div whileHover={{ scale: 1.01 }} className="relative">
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            required
          />
        </motion.div>
      </div>

      {/* Submit Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="w-full py-3 px-6 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2"
      >
        <span>Book Now</span>
        <ArrowRight className="w-4 h-4" />
      </motion.button>
    </motion.form>
  );
}

export default ReservationForm;
