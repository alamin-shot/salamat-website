const Title = ({ children }) => {
  return (
    <div className="">
      <h2 className="w-fit text-lg md:text-2xl xl:text-3xl font-medium capitalize bg-linear-to-r from-[#18ac8f] via-[#6baa0b] to-[#e96c27] bg-clip-text text-transparent ">
        {children}
      </h2>
    </div>
  );
};

export default Title;
