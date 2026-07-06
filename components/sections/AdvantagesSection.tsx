import Button from "../button/Button";
import Image from "next/image";
import { getImageUrl } from "@/lib/utils";
import Link from "next/link";

interface AdvantagesProps {
  cta: string;
  image?: string;
  items: { description: string }[];
}

export default function AdvantagesSection({
  items,
  image,
  cta,
}: AdvantagesProps) {
  return (
    <section>
      <div className="mt-[93px] md:mt-[278px]">
        <h2 className="font-kyiv uppercase max-w-[305px] mb-[46px] md:mb-[121px] md:max-w-[1040px] ml-[19px] lg:ml-[238px] text-[#F5F5F5] font-medium text-body md:text-[60px] lg:text-title leading-[133%] tracking-normal ">
          ADVANTAGES WORKING WITH US
        </h2>

        {/* Mobile list */}
        <ul className="flex flex-col gap-[11px] md:hidden mb-[46.23px] ml-[19px]">
          {items.map((item, i) => (
            <li
              key={i}
              className="text-[#F5F5F5] text-[15px] font-inter leading-[139%] tracking-normal font-medium"
            >
              {item.description}
            </li>
          ))}
        </ul>

        {/* Mobile image — exact: 350x221, radius 14px, left 11px */}
        {image && (
          <div className="md:hidden mb-8 ml-[11px] w-[350px] h-[221px] rounded-[14px] overflow-hidden">
            <Image
              src={getImageUrl(image)}
              alt="Carpentry work"
              width={350}
              height={221}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Mobile CTA — exact: 219x33, radius 42px, left 76px */}
        <div className="md:hidden flex ml-19">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center w-54.75 h-8.25 px-4.25 py-2.5 text-[15px] font-bold rounded-[42px] bg-steel text-white transition-opacity hover:opacity-80 font-inter"
          >
            {cta}
          </Link>
        </div>

        {/* Medium — stacked like mobile, centered */}
        <div className="hidden md:block lg:hidden max-w-[600px] mx-auto px-6">
          <ul className="flex flex-col gap-5 mb-10">
            {items.map((item, i) => (
              <li
                key={i}
                className="text-white text-[22px] text-center font-inter leading-[139%] tracking-normal font-medium"
              >
                {item.description}
              </li>
            ))}
          </ul>

          {image && (
            <div className="mx-auto w-full h-[320px] rounded-[28px] overflow-hidden">
              <Image
                src={getImageUrl(image)}
                alt="Carpentry work"
                width={600}
                height={320}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Desktop — image left, text right */}
        <div className="hidden lg:block max-w-[1440px] mx-auto">
          <div className="flex flex-row ml-[101px] mr-[151px] gap-[122px] items-center">
            {image && (
              <div className="w-[609px] h-[386px] flex-shrink-0 rounded-[42px] overflow-hidden relative">
                <Image
                  src={getImageUrl(image)}
                  alt="Carpentry work"
                  width={609}
                  height={386}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <ul className="flex-1 min-w-0 flex flex-col gap-6">
              {items.map((item, i) => (
                <li
                  key={i}
                  className="font-inter font-medium text-[30px] leading-[139%] tracking-normal text-white"
                >
                  {item.description}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex justify-center mt-[121px]">
          <a
            href="/contact"
            className="flex items-center justify-center bg-steel text-white transition-opacity hover:opacity-80 rounded-[42px] h-[58px] pt-[11px] pr-[70px] pb-[11px] pl-[70px]"
          >
            <span
              className="font-inter font-bold text-[30px] leading-[100%] tracking-normal whitespace-nowrap"
              style={{ width: "332px", height: "36px" }}
            >
              {cta}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
