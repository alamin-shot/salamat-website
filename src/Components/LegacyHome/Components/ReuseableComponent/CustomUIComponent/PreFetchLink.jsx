"use client";

import { useRouter } from "next/navigation";

export default function PreFetchLink({
  href,
  children,
  className,
  onClick,
  prefetch,
  ...props
}) {
  const router = useRouter();

  const handleNavigation = (e) => {
    if (onClick) {
      onClick(e);
    }

    if (!e.defaultPrevented) {
      e.preventDefault();
      router.push(href);
    }
  };

  return (
    <a href={href} onClick={handleNavigation} className={className} {...props}>
      {children}
    </a>
  );
}
