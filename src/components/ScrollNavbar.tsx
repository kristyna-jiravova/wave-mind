"use client";

import { ReactNode, useEffect, useState, type CSSProperties } from "react";

type ScrollNavbarProps = {
  children: ReactNode;
  isProductPage: boolean;
};

export const ScrollNavbar = ({ children, isProductPage }: ScrollNavbarProps) => {
  const [scrollY, setScrollY] = useState(0);

  const opacity = 0.3 + Math.min(scrollY / 100, 1) * 0.5;

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className="fixed top-0 z-50 flex h-16 w-full items-center bg-(--bg-color) px-4 backdrop-blur-sm md:h-20 md:justify-center"
      style={
        {
          "--bg-color": isProductPage
            ? `rgba(165, 190, 205, ${opacity})`
            : `rgba(255, 255, 255, ${opacity})`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
};
