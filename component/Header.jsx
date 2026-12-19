
import Link from "next/link";
import Image from "next/image";

import { FaBriefcase } from "react-icons/fa";
import { FaPhoneFlip } from "react-icons/fa6";
import { IoPersonSharp } from "react-icons/io5";

import "./header.css";

const flowerItems = [
  {
    href: "/contact",
    ariaLabel: "تماس با من",
    className: "back-one",
    width: "w-4/5 md:w-4/8",
    background: "bg-[#9A6874]",
    hover: "hover:bg-[#8C5A66]",
    icon: FaPhoneFlip,
    iconClass: "md:h-[38%] h-[40%] w-auto text-red-50",
    padding: "md:pr-5 pr-4",
    transition: "transition-colors",
  },
  {
    href: "/about",
    ariaLabel: "درباره من",
    className: "back-two",
    width: "w-3/5 md:w-3/8",
    background: "bg-[#A2717D]",
    hover: "hover:bg-[#956471]",
    icon: IoPersonSharp,
    iconClass: "md:h-[38%] h-[40%] w-auto text-red-50",
    padding: "md:pr-5 pr-4",
    transition: "transition",
  },
  {
    href: "/projects",
    ariaLabel: "نمونه کارها",
    className: "back-three",
    width: "w-2/5 md:w-2/8",
    background: "bg-[#AA7A86]",
    hover: "hover:bg-[#9D6C78]",
    icon: FaBriefcase,
    iconClass: "md:h-[38%] h-[40%] w-auto text-red-50",
    padding: "md:pr-5 pr-4",
    transition: "transition",
  },
];

const Flower = () => {
  return (
    <header className="w-full min-h-10 md:min-h-12 lg:min-h-14 relative mt-10">
      {flowerItems.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.ariaLabel}
            className={`
              ${item.className}
              ${item.width}
              ${item.background}
              ${item.hover}
              ${item.transition}
              ${item.padding}
              h-full absolute rounded-r-full shadow-lg
              flex justify-end items-center
              duration-300 ease-in-out
            `}
          >
            <Icon className={item.iconClass} aria-hidden="true" />
          </Link>
        );
      })}

      <Link href="/" aria-label="صفحه اصلی">
        <div className="back-four h-full hover:bg-[#A97783] transition duration-300 ease-in-out w-1/5 md:w-1/7 bg-[#B2818D] absolute rounded-r-full shadow-lg flex justify-end items-center md:pr-5 pr-0">
          <Image
            src="/images/decoration/logo-flower.svg"
            alt=""
            width={100}
            height={100}
            className="h-full w-auto object-contain"
          />
        </div>
      </Link>
    </header>
  );
};

export default Flower;
