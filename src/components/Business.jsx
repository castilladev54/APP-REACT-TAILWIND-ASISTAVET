import { features } from "../constants";
import styles, { layout } from "../style";
import Button from "./Button";

//Cartas para llamada a la acción
const FeatureCard = ({ icon, title, content, index }) => (
  <div className={`
  flex 
  flex-row 
  p-6
  background: bg-amber-100
  rounded-[20px] 
  ${index !== features.length - 1 ? "mb-6" : "mb-0"} 
  feature-card`}>
    <div className={`
      w-[64px] 
      h-[64px] 
      rounded-full 
      ${styles.flexCenter}
     bg-terciario`
      }>
      <img src={icon} alt="star" className="
      w-[50%] 
      h-[50%] 
      object-contain" />
    </div>
    <div className="
      flex-1 
      flex 
      flex-col 
      ml-3">
        <h4 className="
        font-poppins 
        font-semibold
      text-black
       text-[22px] 
       leading-[23.4px] mb-1">
        {title}
      </h4>
      <p className="font-poppins font-medium 
      text-black text-[20px] leading-[24px]">
        {content}
      </p>
    </div>
  </div>
);

const Business = () =>  (
  <section id="sobre-nosotros" className={layout.section}>
    <div className={layout.sectionInfo}>
      <h2 className={styles.heading2}>
        Sobre AsistaVet, <br className="sm:block hidden" /> Nuestro Servicio.
      </h2>
      <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
        Fundada en 2019, En AsistaVet, nos dedicamos a brindar atención veterinaria de calidad y
        a cuidar la salud y bienestar de tus Animales.
      </p>
      </div>

    <div className={`${layout.sectionImg} flex-col`}>
      {features.map((feature, index) => (
        <FeatureCard key={feature.id} {...feature} index={index} />
      ))}
    </div>
  </section>
);

export default Business;

