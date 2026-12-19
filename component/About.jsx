import Image from "next/image";

const profile = {
  name: "Alex Morgan",
  role: "UI/UX & Graphic Designer",
  description:
    "I'm Alex Morgan, a passionate UI/UX and Graphic Designer skilled in Figma, Adobe Illustrator, and Photoshop. I enjoy creating modern, elegant, and user-friendly designs that blend creativity with functionality.",
  slogan: "Building Skills For Future.",
};

const tools = [
  {
    src: "/images/icons/figma.svg",
    alt: "Figma logo",
  },
  {
    src: "/images/icons/adobe-illustrato.svg",
    alt: "Adobe Illustrator logo",
  },
  {
    src: "/images/icons/photoshop.svg",
    alt: "Adobe Photoshop logo",
  },
];

export default function About() {
  return (
    <div className="scroll-smooth flex flex-col justify-center items-center md:mt-10 mt-7 md:w-[75%] w-[90%] mx-auto gap-8">
      <div className="min-h-60 w-full flex gap-4">
        <div className="md:w-[50%] w-[100%] rounded-xl shadow-[#9c6975]/15 md:px-0 px-4 pt-4 flex flex-col gap-3">
          <p className="text-3xl font-dancing text-shadow-lg/50 font-bold">
            {profile.name}
          </p>

          <p className="text-lg font-bold font-dancing text-shadow-lg/50">
            {profile.role}
          </p>

          <div className="border-b border-white w-[100%]"></div>

          <p className="justify-content text-shadow-lg/50 font-bold text-justify font-signature md:text-lg text-lg md:leading-12 leading-8 tracking-wide">
            {profile.description}
          </p>

          <div className="flex gap-4 mt-2">
            {tools.map((tool) => (
              <div key={tool.alt}>
                <Image src={tool.src} width={40} height={40} alt={tool.alt} />
              </div>
            ))}
          </div>

          <p className="p-1 text-[#874264] font-bold font-signature leading-[1.05] text-shadow-lg/50 text-4xl py-4">
            {profile.slogan}
          </p>
        </div>
      </div>
    </div>
  );
}
