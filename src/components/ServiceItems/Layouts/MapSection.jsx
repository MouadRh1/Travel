export const MapSection = () => {
  return (
    <div className="relative w-full md:min-w-[50%] h-[300px] md:h-[600px] mt-14 mx-auto md:ml-[50px]">
      <div className="relative pb-[75%] h-0 overflow-hidden bg-gray-100 rounded-xl shadow-lg">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d1232878.8144831643!2d-8.25745841804481!3d31.403688231361365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xda7cd4778aa113b%3A0xb06c1d84f310fd3!2sCasablanca!3m2!1d33.5731104!2d-7.5898433999999995!4m5!1s0xdafee8d96179e51%3A0x5950b6534f87adb8!2sMarrakech!3m2!1d31.622522399999998!2d-7.989825799999999!5e0!3m2!1sfr!2sma!4v1745934256098!5m2!1sfr!2sma"
          className="absolute top-0 left-0 w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};
