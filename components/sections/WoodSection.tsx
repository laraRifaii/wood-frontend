"use client";

import Image from "next/image";
import { WoodType } from "@/types";
import { getImageUrl } from "@/lib/utils";

interface WoodSectionProps {
  woodTypes: WoodType[];
}

export default function WoodSection({ woodTypes }: WoodSectionProps) {
  return (
    <section className="overflow-hidden">
      <div className="max-w-[1440px] relative">
        <h2 className="mt-[83px] md:mt-[266px] text-body md:text-[60px] lg:text-title text-medium text-[#F5F5F5] leading-normal ml-[19px] lg:ml-[243px] max-w-[240px] md:max-w-[746px] mb-[90px] md:mb-[125px] leading-[133%] ">
          THE WOOD WE WORK WITH
        </h2>

        {/* Desktop — horizontal scroll, exact gap-[174px] per Figma */}
        <div className="hidden md:block overflow-x-auto pb-[22px] [scrollbar-width:thin] [scrollbar-color:#32353CBF_transparent] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar]:block [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#32353CBF] [&::-webkit-scrollbar-thumb]:rounded-full">
          <div
            className="flex justify-start gap-43.5 pl-[126px]"
            style={{ width: "max-content" }}
          >
          {woodTypes.map((wood, index) => {
            const imageSrc = getImageUrl(wood.image ?? wood.images?.[0]?.url);
            return (
              <div key={wood.name} className="flex flex-col pb-11 shrink-0">
                <div className="overflow-hidden bg-taupe-light shrink-0 w-[205px] h-[205px] rounded-[42px]">
                  {imageSrc ? (
                    <Image
                      src={imageSrc}
                      alt={wood.name}
                      width={205}
                      height={205}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-taupe-light" />
                  )}
                </div>
                {(() => {
                  const marginClass =
                    index === 0
                      ? "ml-[79px]"
                      : index === 1
                        ? "ml-[76px]"
                        : index === 2
                          ? "ml-[75px]"
                          : "";
                  return (
                    <p
                      className={`text-white text-[30px] font-bold mt-8.25 mb-11 ${marginClass}`}
                    >
                      {wood.name}
                    </p>
                  );
                })()}

                <ul className="flex flex-col gap-7 ">
                  {wood.pros.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Image
                        src="/icons/check.png"
                        alt=""
                        width={25}
                        height={25}
                        className="shrink-0"
                      />
                      <span className="font-inter font-medium text-[30px] leading-[100%] tracking-normal text-white">
                        {item}
                      </span>
                    </li>
                  ))}
                  {wood.cons.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Image
                        src="/icons/cross.png"
                        alt=""
                        width={26}
                        height={26}
                        className="shrink-0"
                      />
                      <span className="font-inter font-medium text-[30px] leading-[100%] tracking-normal text-white">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          </div>
        </div>

        {/* Mobile — horizontal scroll, normal flow, no absolute */}
        <div className="md:hidden overflow-x-auto -mx-4  pb-[22px]">
          <div className="flex  " style={{ width: "max-content" }}>
            {woodTypes.map((wood, index) => {
              const imageSrc = getImageUrl(wood.image ?? wood.images?.[0]?.url);
              ``;
              return (
                <div
                  key={wood.name}
                  className={`flex flex-col items-center shrink-0 mr-[26px] ${index === 0 ? "ml-[47px]" : ""} ${index === 1 ? "mr-[28px] " : ""} `}
                >
                  <div
                    className={`overflow-hidden  bg-taupe-light shrink-0 w-[90px] h-[90px] rounded-[14px]  ${index === 1 ? "mt-[30px] " : ""}`}
                  >
                    {imageSrc ? (
                      <Image
                        src={imageSrc}
                        alt={wood.name}
                        width={90}
                        height={90}
                        className="w-full h-full object-cover flex items-center"
                      />
                    ) : (
                      <div className="w-full h-full bg-taupe-light" />
                    )}
                  </div>
                  <p className="text-white text-sm font-bold mt-[16px] md:mt-[39px] mb-[20px] md:mb-[38px]">
                    {wood.name}
                  </p>
                  <ul className="flex flex-col gap-1.5 items-start">
                    {wood.pros.map((item) => (
                      <li key={item} className="flex items-center gap-1.5">
                        <Image
                          src="/icons/check.png"
                          alt=""
                          width={14}
                          height={14}
                          className="shrink-0"
                        />
                        <span className="font-inter font-medium text-xs text-white">
                          {item}
                        </span>
                      </li>
                    ))}
                    {wood.cons.map((item) => (
                      <li key={item} className="flex items-center gap-1.5">
                        <Image
                          src="/icons/cross.png"
                          alt=""
                          width={14}
                          height={14}
                          className="shrink-0"
                        />
                        <span className="font-inter font-medium text-xs text-white">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
