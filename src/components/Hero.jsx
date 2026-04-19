import React from "react";
import heroImg from "../assets/hero.png";

function Hero() {
  return (
    <section className="w-full px-4 py-6 lg:px-8 lg:py-8">
      <div className="mx-auto grid w-full grid-cols-1 items-center gap-6 rounded-2xl bg-[#f7f2e8] px-5 py-6 shadow-sm lg:grid-cols-2 lg:px-10 lg:py-10">
        <div className="order-2 lg:order-1">
          <h2 className="text-2xl font-bold leading-tight text-[#a68a2c] sm:text-4xl lg:text-5xl">
            DG HERITAGE:
          </h2>
          <h3 className="mt-2 text-4xl font-bold leading-tight text-[#4b1d67] sm:text-5xl lg:text-6xl">
            Timeless Crafts from Madurai
          </h3>
        </div>

        <div className="order-1 overflow-hidden rounded-2xl lg:order-2">
          <img
            src={heroImg}
            alt="Madurai Heritage"
            className="h-[240px] w-full object-cover sm:h-[320px] lg:h-[420px]"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;