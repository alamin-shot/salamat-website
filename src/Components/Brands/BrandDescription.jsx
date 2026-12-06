import React from "react";

const BrandDescription = ({ description }) => {
  if (!description?.trim()) return null;

  return (
    <div className="pt-16">
      <div className="bg-white p-4 md:p-12 rounded-2xl border border-gray-100 shadow-sm">
        <div
          className="
            prose prose-slate max-w-none
            prose-headings:font-extrabold prose-headings:tracking-tight prose-headings:text-slate-900
            prose-h2:text-2xl prose-h2:md:text-4xl prose-h2:mb-6
            prose-h3:text-xl prose-h3:md:text-2xl prose-h3:text-orange-500
            prose-p:text-slate-600 prose-p:text-base prose-p:md:text-lg prose-p:leading-relaxed
            prose-strong:text-slate-800
            prose-a:text-orange-500 prose-a:no-underline hover:prose-a:underline
          "
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </div>
    </div>
  );
};

export default BrandDescription;
