import styles from '../style';
//importar el componente Button si es necesario
import { Button } from './index';

const GetStarted = () => (
  <Button type="button" className={`${styles.flexCenter} w-[140px] h-[140px] rounded-full bg-blue-gradient p-[2px] cursor-pointer`}>
    <div className={`${styles.flexCenter} flex-col text-white w-[100%] h-[100%] rounded-full`}>
      <div className={`${styles.flexStart} flex-row`}>
        <p className="font-poppins font-medium text-[18px] leading-[23px] mr-1">
          <span className="text-gradient">Contáctame</span>
        </p>
      </div>
      <p className="font-poppins font-medium text-[18px] leading-[23px]">
        <span className="text-gradient">Ahora</span>
      </p>
    </div>
  </Button>
)


export default GetStarted