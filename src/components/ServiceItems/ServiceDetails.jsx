import { lazy, Suspense } from "react"; // Ajout de Suspense pour gérer le lazy loading
import { generateSlug } from "../util/Slugify";
// Lazy imports
const HeroSection = lazy(() => import("./Layouts/HeroSection"));
const ActivityService = lazy(() => import("./Layouts/ActivityService"));
// const NavBarSection = lazy(() => import("./Layouts/NavBarSection")); // Si tu veux l'utiliser plus tard

// Fonction pour générer un slug
// export const generateSlug = (title) => {
//   return title
//     .toLowerCase()
//     .replace(/\s+/g, "-")
//     .replace(/[^\w-]+/g, "");
// };

function ServiceDetails() {
  return (
    <div className="w-full">
      <Suspense fallback={<div>Chargement...</div>}>
        <HeroSection />
        {/* <NavBarSection /> */}
        <ActivityService />
      </Suspense>
    </div>
  );
}

export default ServiceDetails;
