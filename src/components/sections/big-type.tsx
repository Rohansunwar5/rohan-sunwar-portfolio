import { Sticker } from "@/components/sticker";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

/** Three staggered poster lines with stickers and a "say hi" chip set inline, sized in em so they scale with the type. */
export function BigType() {
  return (
    <section aria-label="In short" className="card bg-sky px-4 py-24 md:py-36">
      <div className="display mx-auto w-fit whitespace-nowrap text-[clamp(2.1rem,0.25rem+8.5vw,10.5rem)]">
        <p className="flex items-center gap-[0.12em]">
          All <Sticker name="smiley" float className="w-[0.82em]" /> <span className="italic">things product</span>
        </p>
        <p className="flex items-center gap-[0.12em] pl-[0.55em]">
          <Sticker name="check" float className="-ml-[0.75em] w-[0.7em] [animation-delay:-1.5s]" />
          All in
          <a
            href={`mailto:${DATA.email}`}
            aria-label={`Email ${DATA.name}`}
            className="group ml-[0.1em] flex h-[0.86em] items-center gap-[0.12em] rounded-[0.14em] border-[1.5px] border-black bg-violet p-[0.07em] pr-[0.22em] transition-[transform,background-color] duration-300 hover:-rotate-2 hover:bg-yellow"
          >
            <Image
              src="/profile-pic.jpg"
              width={200}
              height={200}
              alt=""
              className="aspect-square h-full w-auto rounded-[0.09em] border-[1.5px] border-black object-cover"
            />
            <span className="label flex items-center gap-1 text-sm text-white transition-colors group-hover:text-black md:text-base">
              Say hi <ArrowUpRight className="size-[1.1em]" strokeWidth={2.5} />
            </span>
          </a>
        </p>
        <p className="flex items-center gap-[0.12em] pl-[0.15em] italic">
          One engineer <Sticker name="laptop" float className="w-[0.9em] [animation-delay:-3s]" />
        </p>
      </div>
    </section>
  );
}
