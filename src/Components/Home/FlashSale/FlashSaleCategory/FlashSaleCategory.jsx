"use client";

import Category1 from "./Category1";
import Category2 from "./Category2";

const FlashSaleCategory = ({ slidersData }) => {
  return (
    <div>
      <Category1 slidersData={slidersData}></Category1>
      <Category2 slidersData={slidersData}></Category2>
    </div>
  );
};

export default FlashSaleCategory;
