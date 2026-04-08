import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-[#c24141] to-[#b91c1c] text-white px-10 py-16 overflow-hidden pb-32">
      {/* CIRCULOS DECORATIVOS */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full"></div>

      <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8">
        
        {/* 🍰 IMAGEN PRINCIPAL */}
        <div className="flex justify-center">
          <div className="bg-white p-2 rounded-full shadow-lg">
            <Image
              src="/pastel.png"
              alt="cake"
              width={240}
              height={240}
              className="w-[240px] h-[240px] object-cover rounded-full"
            />
          </div>
        </div>

        {/* 🧾 TEXTO */}
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            DECADENT <br /> CHOCOLATE <br /> BLISS!
          </h2>

          <p className="mt-3 text-lg text-white/90">
            Satisfy Your Sweetest Cravings
          </p>

          <button className="mt-6 bg-[#7f1d1d] text-white px-6 py-2 rounded-full font-bold">
            SAVE 20%
          </button>
        </div>

        {/* 🍩 IMAGENES DERECHA */}
        <div className="flex flex-col items-center gap-6">
          
          <div className="bg-white p-2 rounded-full shadow-md">
            <Image
              src="/pastelito.png"
              alt="cake"
              width={120}
              height={120}
              className="w-[120px] h-[120px] object-cover rounded-full"
            />
          </div>

          <div className="bg-white p-2 rounded-full shadow-md">
            <Image
              src="/postre.png"
              alt="cake"
              width={120}
              height={120}
              className="w-[120px] h-[120px] object-cover rounded-full"
            />
          </div>

        </div>

      </div>
    </section>
  );
}