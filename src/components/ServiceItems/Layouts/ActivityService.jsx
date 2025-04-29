import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import ReservationForm from "./ReservationForm";
import DescriptionSection from "./DescriptionSection";
import { convertPrice } from "../../util/ConvertPrice";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { generateSlug } from "../../util/Slugify";

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const slideUp = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

function ActivityService({ selectedCurrency }) {
  const { title } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mainImage, setMainImage] = useState(null);

  useEffect(() => {
    const fetchService = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://kayanmarrakech.com/Data_services.php`
        );
        if (!response.ok) throw new Error("Failed to fetch services");

        const data = await response.json();
        const foundService = data.find((s) => generateSlug(s.title) === title);
        console.log("Service récupéré :", foundService);

        if (!foundService) throw new Error("Service not found");

        setService(foundService);
        setMainImage(foundService.image); // set default image principale
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [title]);

  if (loading) {
    return (
      <motion.main
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="min-h-screen flex items-center justify-center p-4"
      >
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-lg text-gray-700">Loading service details...</p>
        </div>
      </motion.main>
    );
  }

  if (error) {
    return (
      <motion.main
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="min-h-screen flex items-center justify-center p-4"
      >
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 max-w-md">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </motion.main>
    );
  }

  if (!service) {
    return (
      <motion.main
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="min-h-screen flex items-center justify-center p-4"
      >
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 max-w-md">
          <p className="font-bold">Not Found</p>
          <p>Service not found!</p>
        </div>
      </motion.main>
    );
  }

  return (
    <motion.main
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Header */}
      <motion.div
        variants={slideUp}
        className="flex flex-wrap items-baseline mb-12"
      >
        <h1 className="text-3xl sm:text-4xl font-bold mr-3 text-gray-900">
          Activity
        </h1>
        <div className="w-1 h-8 bg-amber-500 mr-3 hidden sm:block"></div>
        <h3 className="text-2xl sm:text-3xl font-medium text-amber-600">
          {service.title}
        </h3>
      </motion.div>

      {/* Main Content */}
      <motion.div
        variants={slideUp}
        className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-xl transition-shadow duration-300"
      >
        <div className="flex flex-col lg:flex-row">
          {/* Images Section */}
          <div className="w-full lg:w-3/5 p-6">
            {/* Image principale */}
            <motion.div
              className="w-full relative group mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <img
                src={mainImage}
                alt={service.title}
                className="w-full h-[350px] md:h-[390px] object-cover rounded-2xl shadow-xl border-4 border-white/80 group-hover:border-amber-400/50 transition-all duration-500"
              />
              <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                <p className="text-xl font-bold">Vue Principale</p>
                <p className="text-sm">Explorez cette activité</p>
              </div>
            </motion.div>

            {/* Galerie secondaire Swiper */}
            {service.detail_images && service.detail_images.length > 0 ? (
              <Swiper
                spaceBetween={16}
                slidesPerView={2}
                breakpoints={{
                  640: { slidesPerView: 3 },
                  768: { slidesPerView: 4 },
                  1024: { slidesPerView: 5 },
                }}
                className="mySwiper"
              >
                {service.detail_images.map((img, index) => (
                  <SwiperSlide key={index}>
                    <div
                      className="relative group cursor-pointer"
                      onClick={() => setMainImage(img)}
                    >
                      <img
                        src={img}
                        alt={`Détail ${index + 1} - ${service.title}`}
                        className="w-full h-[110px] md:h-[120px] object-cover rounded-xl shadow-lg border-2 border-white/80 hover:border-amber-400 transition-all duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-2 left-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-xs font-medium">Vue {index + 2}</p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                <p>Aucune image supplémentaire disponible</p>
              </div>
            )}
          </div>

          {/* Reservation Form */}
          <div className="w-full lg:w-2/5 p-4 bg-gradient-to-br from-amber-50 to-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <ReservationForm key={service.id} service={service} />
            </motion.div>
          </div>
        </div>

        {/* Price Section */}
        <div className="relative inline-block mx-6 my-4">
          <div className="absolute -inset-y-1 -right-1 left-[50%] bg-gradient-to-r from-amber-400/70 to-amber-600 rounded-r-lg blur opacity-80"></div>
          <div className="relative bg-white px-6 py-3 rounded-lg text-center border border-gray-100 shadow-sm">
            <p className="text-sm text-gray-500">Starting from</p>
            <p className="text-2xl font-bold text-amber-600">
              {convertPrice(service.price, selectedCurrency)}{" "}
              <span className="text-sm font-normal">{selectedCurrency}</span>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Description Section */}
      <motion.div
        variants={slideUp}
        transition={{ delay: 0.6 }}
        className="mt-16"
      >
        <DescriptionSection description={service.description} />
      </motion.div>
    </motion.main>
  );
}

export default ActivityService;
