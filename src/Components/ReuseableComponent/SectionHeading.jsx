import Image from "next/image";
import Link from "next/link";

const SectionHeading = ({ logo, link, title }) => {
  return (
    <div className="flex justify-between items-center py-4">
      <div className="flex gap-3 lg:gap-5 items-center">
        <Image
          src={logo}
          alt={title ?? "Heading logo"}
          height={300}
          width={300}
          className="w-14 h-auto text-xl lg:text-3xl bg-dark text-white p-2 aspect-square rounded-xl"
        ></Image>{" "}
        <h2 className="text-2xl lg:text-4xl font-medium text-gray-800">
          {title}
        </h2>
      </div>
      <Link
        prefetch={false}
        href={`${link}`}
        className="text-base lg:text-xl text-blue-400 hover:text-blue-500"
      >
        Explore All
      </Link>
    </div>
  );
};

export default SectionHeading;
