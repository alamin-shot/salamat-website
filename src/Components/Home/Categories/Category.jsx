import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import Image from "next/image";

const Category = ({ categoriesData }) => {
  return (
    <div className=" grid grid-cols-4 md:grid-cols-5 lg:grid-cols-8 gap-2 xl:gap-4 mb-4 lg:mb-6 xl:mb-8 md:mb-6">
      {categoriesData?.map((item) => (
        <PreFetchLink
          href={`/categories/${item?.slug?.toLowerCase()}`}
          key={item?.id}
          aria-label={`${item?.name} home category`}
        >
          <div className="w-full aspect-square bg-gray-100 rounded-2xl md:rounded-[40px] flex flex-col items-center justify-center gap-1.5 md:gap-3 border-transparent hover:border hover:border-orange-600/15 hover:bg-orange-400/2 duration-100">
            <Image
              src={item?.logo}
              alt={`${item?.name} category`}
              width={120}
              height={120}
              className="w-10 h-10 lg:w-14 lg:h-14  xl:w-20 xl:h-20 "
            />
            <p className="text-[10px] lg:text-xs xl:text-sm text-gray-700 whitespace-nowrap">
              {item?.name}
            </p>
          </div>
        </PreFetchLink>
      ))}
    </div>
    // <div className="w-full aspect-square bg-dark rounded-2xl md:rounded-[40px] flex flex-col items-center justify-center gap-2 md:gap-3  border border-transparent hover:border-secondary/20 hover:bg-secondary/2 duration-100">
    //   <Image src={item?.image} alt={item?.name} width={120} height={120} className="w-7 h-7 xl:w-9 xl:h-9 " />
    //   <p className="text-[10px] lg:text-xs xl:text-sm text-gray-700 whitespace-nowrap capitalize">{item?.name}</p>
    // </div>
  );
};

export default Category;
