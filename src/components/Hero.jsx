import styles from "../style";
import { GetStarted } from "../components/index";
import {img1 } from "../assets";

const Hero = () => (
  <section
    id="servicio"
    className={`flex md:flex-row flex-col ${styles.paddingY}`}
  >
    <div
      className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}
    >
      <div className="flex flex-row justify-between items-center w-full ">
        <h1
          className="
        flex-1 
        font-poppins 
        font-semibold 
        ss:text-[72px] 
        text-[52px]
       text-black 
        ss:leading-[75px] 
        leading-[50px] 
        "
        >
          Atención
          <br className="sm:block hidden" />{" "}
          <span
            className="text-gradient
            
            "
          >
            Veterinaria
          </span>
          {""}
        </h1>
      </div>
      <h1
        className="
      font-poppins 
      font-semibold 
      ss:text-[68px] 
      text-[52px]
       text-black 
       ss:leading-[100px] 
       leading-[75px] 
       w-full
       -mt-3
       "
      >
        a Domicilio
      </h1>
      <p className={`${styles.paragraph} max-w-[470px] mt-1`}>
        Cuidado Profesional y compasivo para tu Animal de compañia en la
        Comodidad de tu Hojar.
      </p>
      <div className="ss:flex hidden mt-3">
        <GetStarted />
      </div>
    </div>

    <div className={`flex-1 flex ${styles.flexCenter} md:my-0 my-10 relative`}>
      <img
        src={img1}
        alt="billing"
        className="w-[100%] h-[100%] relative z-[5]"
      />
      {/* gradient start */}
      <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient" /> //
      <div className="absolute z-[1] w-[80%] h-[80%] rounded-full white__gradient bottom-40" />
      <div className="absolute z-[0] w-[50%] h-[50%] right-20 bottom-20 blue__gradient" />
      {/* gradient end */}
    </div>
    <div className={`ss:hidden ${styles.flexCenter}`}>
      <GetStarted />
    </div>
  </section>
);

export default Hero;
