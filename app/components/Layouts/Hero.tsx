import Image from "next/image";
import BtnContact from "../BtnContact";

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      <h1 className=" absolute chrome-text text-[250px] font-(family-name:--font-integral) text-center w-full top-[-5%]">
        HI, I&apos;M ALIF
      </h1>
      <Image
        src="/hero_alif.png"
        alt="Hero portrait of Alif"
        width={1440}
        height={800}
        className="absolute bottom-0 w-[85%] left-1/2 -translate-x-1/2 object-contain z-10"
        priority
      />

      <p className="absolute left-[113px] top-1/2 -translate-y-1/2 z-20 max-w-[390px] text-[23px] uppercase font-semibold leading-relaxed tracking-wide">
        <span className="text-fuchsia-500">Web3 Front End Developer: </span>
        <span className="text-white">Building Bold, Memorable, and Decentralized Projects.</span>
      </p>

      <div className="absolute right-[113px] top-1/2 -translate-y-1/2 z-20">
        <BtnContact />
      </div>

      {/* Gradient fade bottom — blends black hero into #0D0D0D page background */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-background to-transparent z-20" />
    </section>
  );
}
