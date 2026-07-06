import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
<footer className="relative z-[10000] w-full bg-charcoal border-t border-white/10 shadow-[0px_-6px_52px_0px_#F5F5F52B]">
      <div className="flex flex-col md:flex-row items-center md:items-center gap-8 md:gap-[70px]">
        {/* Logo — exact: 197x83.8 */}
        <Link href="/">
          <Image
            src="/icons/logo.png"
            alt="BioWood Logo"
            width={197}
            height={83.8}
            className="w-[162px] h-[69px] md:w-[197px] md:h-[83.8px] mt-[72px] md:ml-[87px] md:mt-[40px] md:mb-[38.2px]  lg:ml-[102px] lg:mt-[70px] lg:mb-[58.2px]"
          />
        </Link>

        {/* Contact — row layout, exact gaps */}
        <div className="flex flex-col md:flex-row items-center md:items-center gap-6 md:gap-[107px]">
          
          <a  href="tel:+96170000000"
            className="flex items-center gap-[14px] text-white hover:text-steel transition-colors"
          >
            <Image
              src="/icons/phone.svg"
              width={39}
              height={39}
              className="w-[24px] h-[24px] md:w-[39px] md:h-[39px]"
              alt="phone"
            />
            <span className="font-inter font-medium text-[15px] md:text-[30px] leading-[139%] tracking-normal">
              +420 000 000 000
            </span>
          </a>

          <div className="flex items-center gap-[14px] text-white">
            <Image
              src="/icons/geo.svg"
              width={37.5}
              height={50}
              className="w-[24px] h-[24px] md:w-[37.5px] md:h-[50px]"
              alt="geo"
            />
            <span className="font-inter font-medium text-[15px] md:text-[30px] leading-[139%] tracking-normal">
              Na Plzeňce 1166/0 150 00
            </span>
          </div>
        </div>
      </div>


      <div
        className="border-t px-6 lg:px-[102px] py-4 flex flex-col md:flex-row items-center justify-between gap-2"
        style={{ borderColor: "rgba(255,255,255,0.05)" }}
      >
       

        <Link
          href="/privacy-policy"
          className="font-inter font-medium text-center md:text-left text-[11px] md:text-[20px] leading-[139%] tracking-normal"
          style={{ color: "#F5F5F5", width: "134px", height: "28px" }}
        >
          Privacy Policy
        </Link>

        <Link
          href="/admin/dashboard"
          className="text-xs"
          style={{ color: "#F5F5F5" }}
        >
          Admin
        </Link>
      </div>
    </footer>
  );
}