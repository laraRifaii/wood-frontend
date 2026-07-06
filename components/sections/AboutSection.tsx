import { getImageUrl } from "@/lib/utils";
import { TextSection } from "@/types";
import Image from "next/image";

export default function AboutSection({
  brandName,
  description,
  image1,
  image2,
  image3,
}: TextSection) {
  return (
    <section className="mt-[294px] mr-[28px] md:mr-[40px] lg:mr-[115px]">
      <div className="bg-obsidian/90 flex flex-col md:flex-row overflow-hidden min-h-[674px] lg:min-h-[775px] rounded-tr-[42px] rounded-br-[42px] gap-2 md:gap-[24px] shadow-[0px_4px_52px_0px_rgba(245,245,245,0.17)]">
        {/* Left — text */}
        <div className="flex-1 min-w-0">
          <h2
            className="font-kyiv text-white leading-tight mb-6 pt-[44px]"
            style={{
              fontSize: "clamp(28px, 5vw, 56px)",
              paddingLeft: "clamp(18px, 12vw, 243px)",
            }}
          >
            ABOUT US
          </h2>
          <p
            className="text-white leading-[139%] font-inter"
            style={{
              fontSize: "clamp(15px, 2.2vw, 30px)",
              paddingLeft: "clamp(17px, 13vw, 253px)",
              paddingRight: "clamp(17px, 4vw, 47px)",
            }}
          >
            <strong>{brandName}</strong>
            {brandName && description ? " — " : ""}
            {description}
          </p>
        </div>

        {/* Right — image cluster, fully fluid */}
        {(image1 || image2 || image3) && (
          <div className="flex justify-center md:justify-end items-center py-8 shrink-0 pr-4 md:pr-8">
            <div
              className="flex flex-col w-full"
              style={{ width: "clamp(220px, 34vw, 500px)" }}
            >
              {image1 && (
                <Image
                  src={getImageUrl(image1) || "/images/about1.png"}
                  alt="About 1"
                  className="rounded-[14px] object-cover shadow-lg w-[41%] h-auto aspect-square"
                  style={{
                    zIndex: 10,
                    marginLeft: "48%",
                    marginTop: "12%",
                  }}
                  width={205}
                  height={205}
                />
              )}
              {image2 && (
                <Image
                  src={getImageUrl(image2) || "/images/about2.png"}
                  alt="About 2"
                  className="rounded-[43px] object-cover w-[70%] h-auto aspect-square"
                  style={{
                    zIndex: 30,
                    marginLeft: "6%",
                    marginTop: "-17.6%",
                  }}
                  width={350}
                  height={347}
                />
              )}
              {image3 && (
                <Image
                  src={getImageUrl(image3) || "/images/about3.png"}
                  alt="About 3"
                  className="rounded-[14px] md:rounded-[30px] lg:rounded-[42px] object-cover shadow-lg w-[41%] h-auto aspect-square"
                  style={{
                    zIndex: 20,
                    marginLeft: "33%",
                    marginTop: "4%",
                  }}
                  width={205}
                  height={205}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}