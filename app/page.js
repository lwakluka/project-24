import Image from "next/image";
import Header from "./components/header";
import { Aperture, BadgeMinus, Umbrella, Film } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <main className="flex flex-col gap-5 items-center justify-center font-light">
        <div>
          <BadgeMinus size={35} className="mx-auto" />
          <h3 className="text-center text-3xl ">
            New Portfolio
          </h3>
        </div>
        <div>
          <span>
            <h1 className="text-center text-5xl md:text-8xl tracking-tight">
              Louis Ansa, <br /> multi-disciplinary <br /> designer
            </h1>
          </span>
          <span className="flex justify-center items-center gap-5 mt-10 ">
            <Aperture size={25} className="" />
            <Umbrella size={25} className="" />
            <Film size={25} className="" />
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:gap-50 my-10">
          <span>
            <p className="text-center text-red-300">
              DESIGNS <br /> LOUIS ANNA
            </p>
          </span>
          <span>
            <p className="text-center text-red-300">
              CODE
              <br />
              EMMANUEL DUGONI
            </p>
          </span>
          <span>
            <p className="text-center text-red-300">
              ICONS
              <br />
              WILLIAM ANSA
            </p>
          </span>
        </div>
      </main>
    </div>
  );
}
