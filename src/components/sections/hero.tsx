import { Sticker } from "@/components/sticker";
import Image from "next/image";
import bg from "../../../public/hero/Futuristic Blue Spline and Glass Star.png";

export function Hero() {
  return (
    <section
      id="top"
      className="card relative flex min-h-[calc(100svh-44px)] flex-col items-center justify-center bg-sky px-4 pb-14 pt-32"
    >
      <Image src={bg} alt="" fill priority placeholder="blur" sizes="100vw" className="object-cover object-[86%_50%] md:object-center" />

      <div className="relative">
        <h1 className="display text-[clamp(8rem,1rem+26vw,29rem)] leading-[0.8]">
          Rohan<span className="sr-only"> Sunwar, product-minded engineer</span>
        </h1>
        <Sticker name="rocket" float className="absolute -left-[8%] -top-[12%] w-[15%]" />
        <Sticker name="smiley" float className="absolute left-[48%] top-[4%] w-[14%] [animation-delay:-1s]" />
        <Sticker name="laptop" float className="absolute -right-[11%] top-[44%] w-[17%] [animation-delay:-2s]" />
        <Sticker name="check" float className="absolute -left-[6%] -bottom-[8%] w-[13%] [animation-delay:-3s]" />
      </div>

      <p aria-hidden className="relative mt-6 text-center text-[clamp(1.75rem,1rem+2.6vw,3.25rem)] font-medium tracking-[-0.02em]">
        Product-minded engineer.
      </p>
      <div className="relative mt-8 flex flex-wrap justify-center gap-2">
        <a href="#work" className="btn h-12 bg-white px-6">
          View work
        </a>
        <a href="#contact" className="btn h-12 bg-white px-6">
          Get in touch
        </a>
      </div>
    </section>
  );
}
