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
    <section className="mt-[294px] mr-[28px] md:mr-[40px] lg:mr-[115px] ">
      <div className="bg-obsidian/90 relative overflow-hidden min-h-[674px] md:min-h-[674px] lg:min-h-[775px] rounded-tr-[42px] rounded-br-[42px] grid grid-cols-1 md:grid-rows-[250px_560px] lg:grid-cols-[650px_600px] gap-2 md:gap-[4px] lg:gap-[62px] shadow-[0px_4px_52px_0px_rgba(245,245,245,0.17)]">
        {/* Left — text */}
        <div>
          <h2
            className="font-kyiv text-white leading-tight mb-6 pt-[44px]"
            style={{
              fontSize: "clamp(36px, 5vw, 56px)",
              paddingLeft: "clamp(18px, 12vw, 243px)",
            }}
          >
            ABOUT US
          </h2>
          <p
            className="text-white text-[15px] pr-[47px] md:text-[20px] lg:text-[30px] leading-[139%] font-inter"
            style={{ paddingLeft: "clamp(17px, 13vw, 253px)" }}
          >
            <strong>{brandName}</strong>
            {brandName && description ? " — " : ""}
            {description}
          </p>
        </div>

        {/* Right — staggered overlapping images */}
   {/* Right — staggered overlapping images */}
{(image1 || image2 || image3) && (
  <div className="relative w-full flex justify-start md:justify-end lg:justify-center py-8">
    <div className="relative w-[280px] md:w-[320px] lg:w-[500px]">
      {image1 && (
        <Image
          src={getImageUrl(image1) || "/images/about1.png"}
          alt="About 1"
          className="mt-[0px] md:mt-[40px] lg:mt-[61px] lg:mr-[70px] ml-[53%] md:ml-[34%] lg:ml-[48%] w-[111px] h-[112px] md:w-[140px] md:h-[140px] lg:w-[205px] lg:h-[205px] rounded-[14px] object-cover shadow-lg max-w-full"
          style={{ zIndex: 10 }}
          width={205}
          height={205}
        />
      )}
      {image2 && (
        <Image
          src={getImageUrl(image2) || "/images/about2.png"}
          alt="About 2"
          className="-mt-[88px] md:-mt-[60px] lg:-mt-[88px] ml-[9%] md:ml-[5%] lg:ml-[6%] w-[182.81px] h-[182.81px] md:w-[230px] md:h-[228px] lg:w-[350px] lg:h-[347px] rounded-[43px] object-cover max-w-full"
          style={{ zIndex: 30 }}
          width={350}
          height={347}
        />
      )}
      {image3 && (
        <Image
          src={getImageUrl(image3) || "/images/about3.png"}
          alt="About 3"
          className="ml-[44%] md:ml-[28%] lg:ml-[33%] mt-5 md:mt-3 lg:mt-5 w-[111px] h-[111px] md:w-[140px] md:h-[140px] lg:w-[205px] lg:h-[205px] rounded-[14px] md:rounded-[30px] lg:rounded-[42px] object-cover shadow-lg max-w-full"
          style={{ zIndex: 20 }}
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