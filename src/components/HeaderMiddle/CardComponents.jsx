import { DollarSign, Heart, Headphones, UserCheck, Star } from "lucide-react";
import { SiTripadvisor } from "react-icons/si";
import { motion } from "framer-motion";

const features = [
  {
    icon: <DollarSign size={40} />,
    title: "Les Prix les Plus Bas",
    description:
      "Garantie des prix les plus compétitifs pour toutes nos excursions",
  },
  {
    icon: <Heart size={40} />,
    title: "La meilleure sélection",
    description: "Curated selection of the top-rated experiences in Morocco",
  },
  {
    icon: <SiTripadvisor size={40} />,
    title: "Recommandé sur tripadvisor",
    description: "Certified excellence by thousands of travelers",
    link: "https://www.tripadvisor.com/Attraction_Review-g293734-d33022247-Reviews-Aerport_Taxi_Maarakech-Marrakech_Marrakech_Safi.html ",
  },
  {
    icon: <UserCheck size={40} />,
    title: "Réservation simple et rapide",
    description: "Processus de réservation en ligne simple et sécurisé",
  },
  {
    icon: <Headphones size={40} />,
    title: "24/7 Assistance",
    description: "Support client disponible à tout moment",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function CardComponents() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Les Meilleurs Excursions
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Excursion Maroc au départ de{" "}
            <span className="bg-gradient-to-b from-orange-500 to-red-600 bg-clip-text text-transparent">
              Marrakech
            </span>
          </h1>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Notre Agence vous donne le meilleur service des Excursions et
            Circuits au Maroc à un prix bas. Découvrez des expériences
            inoubliables avec notre expertise locale.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -10 }}
              className="bg-white cursor-pointer rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {feature.link ? (
                <a
                  href={feature.link}
                  target="_blank"
                  className="block p-8 text-center"
                >
                  <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-b from-orange-400 to-red-400 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-500 transition-colors duration-300 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto transition-all duration-300">
                    {feature.description}
                  </p>
                </a>
              ) : (
                <div className="p-8 text-center">
                  <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-b from-orange-400 to-red-400 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-500 transition-colors duration-300 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto transition-all duration-300">
                    {feature.description}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            Voir Toutes les Excursions
          </button>
        </motion.div> */}
      </div>
    </div>
  );
}
