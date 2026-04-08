import Image from "next/image";

const products = [
  {
    name: "Rich Chocolate Truffle Cake",
    price: "₹500",
    rating: 4,
    reviews: "500",
    img: "/pastel.png",
  },
  {
    name: "Choco Chip Truffle Cake Cake",
    price: "₹509",
    rating: 4,
    reviews: "300",
    img: "/pastelito.png",
  },
  {
    name: "Tropical Fruit N Almond Cake Cake",
    price: "₹509",
    rating: 4,
    reviews: "100",
    img: "/postre.png",
  },
  {
    name: "Rich Butterscoch Crunch Cairte Cake",
    price: "₹399",
    rating: 4,
    reviews: "300",
    img: "/pastel.png",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill={i <= count ? "#b91c1c" : "none"} stroke="#b91c1c" strokeWidth="1">
          <polygon points="6,1 7.5,4.5 11,4.5 8.5,7 9.5,11 6,9 2.5,11 3.5,7 1,4.5 4.5,4.5"/>
        </svg>
      ))}
    </div>
  );
}

export default function Products() {
  return (
    <section className="px-10 py-6">

      <h2 className="text-xl font-extrabold text-[#7f1d1d] mb-6">
        Bestsellers from Across the Country
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-[#f1d0c8] relative flex flex-col gap-2">

            {/* CORAZON */}
            <button className="absolute top-3 left-3 z-10">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#b91c1c" stroke="#b91c1c" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
              </svg>
            </button>

            {/* IMAGEN */}
            <div className="flex justify-center pt-4">
              <Image
                src={p.img}
                alt={p.name}
                width={120}
                height={120}
                className="w-[120px] h-[120px] object-cover rounded-full"
              />
            </div>

            {/* INFO */}
            <div className="flex flex-col gap-1 mt-2">
              <p className="text-sm font-semibold text-[#7f1d1d] leading-tight">{p.name}</p>
              <p className="text-sm font-bold text-[#7f1d1d]">{p.price}</p>
              <div className="flex items-center gap-1">
                <Stars count={p.rating} />
                <span className="text-xs text-[#7f1d1d]/60">{p.reviews}</span>
              </div>
            </div>

            {/* BOTON FLECHA */}
            <button className="absolute bottom-3 right-3 bg-[#b91c1c] text-white rounded-full w-7 h-7 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>

          </div>
        ))}
      </div>

      {/* VIEW ALL */}
      <div className="flex justify-end mt-6">
        <button className="bg-[#b91c1c] text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-[#991b1b]">
          VIEW ALL
        </button>
      </div>

    </section>
  );
}