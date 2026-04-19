import React from "react";

const deals = [
  { name: "Sandalwood Ganesha", price: "₹850", old: "₹1,200" },
  { name: "Temple Jewelry Necklace", price: "₹850", old: "₹1,200" },
  { name: "Madurai Cotton Towel", price: "₹850", old: "₹1,200" },
  { name: "Painted Painted Box", price: "₹850", old: "₹1,200" },
  { name: "Bronze Lamp", price: "₹850", old: "₹1,200" },
  { name: "Hand-Woven Placemats", price: "₹850", old: "₹1,200" },
];

function Deals() {
  return (
    <section className="w-full px-4 pb-10 lg:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <h2 className="mb-4 text-2xl font-bold text-[#a68a2c] sm:text-3xl">
          DEALS OF THE DAY
        </h2>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {deals.map((item) => (
            <div
              key={item.name}
              className="flex flex-col overflow-hidden rounded-xl border border-[#d9c98a] bg-white p-2 shadow-sm"
            >
              <div className="h-36 rounded-lg bg-gradient-to-br from-[#f6efe2] to-[#ead9b0] sm:h-40" />
              <div className="p-2 text-center">
                <h3 className="text-sm font-medium text-[#2b2b2b]">{item.name}</h3>
                <div className="mt-2 text-sm">
                  <span className="mr-2 text-gray-400 line-through">{item.old}</span>
                  <span className="font-bold text-[#a68a2c]">{item.price}</span>
                </div>
                <button className="mt-3 w-full rounded-full bg-[#4b1d67] py-2 text-xs font-semibold text-white">
                  ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Deals;