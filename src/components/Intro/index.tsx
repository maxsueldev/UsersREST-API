import type { ReactNode } from "react";
import logoNuvemID from "../../../public/logo.png";
import { Circle } from "../Circle";

interface IntroProps {
  textoApresentacao: string;
  subtituloApresentacao: string;
  detalheCard: string;
  tituloCard: string;
  subtituloCard: string;
  children: ReactNode;
}

const Intro = ({
  textoApresentacao,
  subtituloApresentacao,
  detalheCard,
  tituloCard,
  subtituloCard,
  children,
}: IntroProps) => {
  return (
    <div className="md:flex">
      <div className="relative overflow-hidden bg-bgprimary md:w-[55%] lg:w-[40%] xl:w-[30%] min-h-svh p-8 text-white">
        <header className="relative z-10 flex items-center">
          <img className="w-12" h-12 src={logoNuvemID} alt="Logo NuvemID" />
          <p className="text-xl font-bold ml-3">NuvemID</p>
        </header>
        <div className="content relative z-10">
          <h2 className="font-bold text-5xl sm:text-4xl leading-14 sm:leading-8 md:leading-11 mt-24 lg:mt-28 ">
            {textoApresentacao}
          </h2>
          <p className="mt-1 text-xl">{subtituloApresentacao}</p>
        </div>
        <Circle
          size="300px"
          className="absolute left-0 bottom-0 z-0 -translate-x-1/4 translate-y-1/3 opacity-20 pointer-events-none"
        />
      </div>
      <div className="content lg:flex lg:flex-1 lg:justify-center lg:items-center p-8 bg-white lg:bg-gray300">
        <div className="bg-white lg:rounded-xl lg:px-8 lg:py-4">
          <p className="text-bgprimary font-bold text-xl lg:text-sm">
            {detalheCard}
          </p>
          <h2 className="font-bold text-3xl pt-6 pb-1 text-textprimary">
            {tituloCard}
          </h2>
          <p className="text-sm pb-5 text-textsecondary">{subtituloCard}</p>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Intro;
