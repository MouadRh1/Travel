import styles from "./StylingLayouts/DescriptionSectionStyle.module.css";
import { MapSection } from "./MapSection";

function DescriptionSection({ description }) {
  return (
    <>
      <div>
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold">About activity</span>
          <span className="text-3xl font-extrabold">|</span>
        </div>
        <h3 className="text-2xl font-bold text-red-600">Description</h3>
      </div>

      <div className={`flex flex-col md:flex-row`}>
        <p
          className={`text-justify mt-20 max-w-full md:max-w-[50%] overflow-hidden ${styles.descriptionPara}`}
        >
          {description}
        </p>

        <MapSection />
      </div>
      <footer />
    </>
  );
}

export default DescriptionSection;
