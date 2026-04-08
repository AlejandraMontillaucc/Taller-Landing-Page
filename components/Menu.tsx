import Image from "next/image";

const products = [
  { name: "Rich Chocolate Truffle Cake", price: "₹500", reviews: "500", img: "/pastel.png" },
  { name: "Choco Chip Truffle Cake Cake", price: "₹509", reviews: "300", img: "/pastelito.png" },
  { name: "Tropical Fruit N Almond Cake Cake", price: "₹509", reviews: "100", img: "/postre.png" },
  { name: "Rich Butterscoch Crunch Cairte Cake", price: "₹399", reviews: "300", img: "/pastel.png" },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map((i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 12 12" fill={i <= 4 ? "#b91c1c" : "none"} stroke="#b91c1c" strokeWidth="1">
          <polygon points="6,1 7.5,4.5 11,4.5 8.5,7 9.5,11 6,9 2.5,11 3.5,7 1,4.5 4.5,4.5"/>
        </svg>
      ))}
    </div>
  );
}

export default function Menu() {
  return (
    <section className="-mt-28 px-10 relative z-20 mb-8">
      <div className="bg-white rounded-[30px] shadow-xl px-10 py-8 w-full">

        {/* ---- FILA MENU ---- */}
        <div className="flex items-start justify-between gap-8">

          {/* IZQUIERDA */}
          <div className="flex flex-col min-w-[200px]">
            <h2 className="text-2xl font-extrabold text-[#7f1d1d]">Menu</h2>
            <p className="text-sm text-[#7f1d1d]/60 mt-1">What will you wish for?</p>
            <div className="flex gap-3 mt-6">
              <div className="border border-[#f1d0c8] rounded-xl p-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b91c1c" strokeWidth="1.5">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
              </div>
              <div className="border border-[#f1d0c8] rounded-xl p-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b91c1c" strokeWidth="1.5">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87"/>
                  <path d="M16 3.13a4 4 0 010 7.75"/>
                </svg>
              </div>
              <div className="border border-[#f1d0c8] rounded-xl p-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b91c1c" strokeWidth="1.5">
                  <rect x="2" y="3" width="20" height="14" rx="2"/>
                  <path d="M8 21h8m-4-4v4"/>
                </svg>
              </div>
            </div>
          </div>

          {/* 4 CARDS DERECHA */}
          <div className="flex gap-4 flex-1 justify-end">
            {[
              { label: "CLASSIC", selected: true, icon: (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#b91c1c" strokeWidth="1.5">
                  <circle cx="24" cy="20" r="10"/>
                  <path d="M14 20c0 5.5 4.5 10 10 10s10-4.5 10-10"/>
                  <path d="M10 30h28v4a2 2 0 01-2 2H12a2 2 0 01-2-2v-4z"/>
                  <circle cx="20" cy="18" r="1.5" fill="#b91c1c" stroke="none"/>
                  <circle cx="28" cy="18" r="1.5" fill="#b91c1c" stroke="none"/>
                </svg>
              )},
              { label: "DOURMET", selected: false, icon: (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#b91c1c" strokeWidth="1.5">
                  <rect x="8" y="28" width="32" height="10" rx="2"/>
                  <path d="M12 28v-4c0-6 4-12 12-12s12 6 12 12v4"/>
                  <line x1="8" y1="33" x2="40" y2="33"/>
                </svg>
              )},
              { label: "DESSERTS", selected: false, icon: (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#b91c1c" strokeWidth="1.5">
                  <path d="M16 38V26c0-5 3-10 8-10s8 5 8 10v12"/>
                  <path d="M12 38h24"/>
                  <path d="M24 16v-4"/>
                  <circle cx="24" cy="9" r="2"/>
                </svg>
              )},
              { label: "COOKIES", selected: false, icon: (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#b91c1c" strokeWidth="1.5">
                  <circle cx="24" cy="24" r="14"/>
                  <circle cx="20" cy="20" r="2" fill="#b91c1c" stroke="none"/>
                  <circle cx="29" cy="18" r="1.5" fill="#b91c1c" stroke="none"/>
                  <circle cx="18" cy="29" r="1.5" fill="#b91c1c" stroke="none"/>
                  <circle cx="28" cy="28" r="2" fill="#b91c1c" stroke="none"/>
                </svg>
              )},
            ].map((cat) => (
              <div key={cat.label} className={`flex flex-col items-center gap-2 bg-white rounded-2xl px-6 py-4 min-w-[110px] ${cat.selected ? "border-2 border-[#f1d0c8] shadow-md" : "border border-[#f1d0c8]"}`}>
                {cat.icon}
                <p className="text-xs font-bold text-[#7f1d1d] tracking-wide">{cat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ---- DIVISOR ---- */}
        <div className="border-t border-[#f1d0c8] my-8"/>

        {/* ---- BESTSELLERS ---- */}
        <h2 className="text-xl font-extrabold text-[#7f1d1d] mb-6">
          Bestsellers from Across the Country
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p, i) => (
            <div key={i} className="bg-[#fdf6f3] rounded-2xl p-4 border border-[#f1d0c8] relative flex flex-col gap-2">

              <button className="absolute top-3 left-3 z-10">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#b91c1c" stroke="#b91c1c" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                </svg>
              </button>

              <div className="flex justify-center pt-4">
                <Image
                  src={p.img}
                  alt={p.name}
                  width={120}
                  height={120}
                  className="w-[120px] h-[120px] object-cover rounded-full"
                />
              </div>

              <div className="flex flex-col gap-1 mt-2">
                <p className="text-sm font-semibold text-[#7f1d1d] leading-tight">{p.name}</p>
                <p className="text-sm font-bold text-[#7f1d1d]">{p.price}</p>
                <div className="flex items-center gap-1">
                  <Stars />
                  <span className="text-xs text-[#7f1d1d]/60">{p.reviews}</span>
                </div>
              </div>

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

        {/* ---- DIVISOR ---- */}
        <div className="border-t border-[#f1d0c8] my-8"/>

        {/* ---- OUR PROMISE ---- */}
        <h2 className="text-2xl font-extrabold text-[#7f1d1d]">Our Promise</h2>
        <p className="text-sm text-[#7f1d1d]/60 mb-6">Therts no secret spell – only honest the wark!</p>

        <div className="flex gap-6">

          {/* IZQUIERDA */}
          <div className="flex flex-col gap-4 w-[45%]">

            {/* STATS */}
            <div className="bg-[#fdf0ee] rounded-2xl p-5">
              <p className="text-sm text-[#7f1d1d]/70 mb-4">A glimpes roa secret spell – only hocial world!</p>
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { icon: "🚚", label: "ON-TIME\nDELIVERY" },
                  { icon: "🎨", label: "5100+\nDESIGNS" },
                  { icon: "📦", label: "2 CR+\nORDERS" },
                  { icon: "🧁", label: "BAKED\nFRESH" },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col items-center gap-1">
                    <div className="border border-[#f1d0c8] rounded-xl p-2 text-xl">{s.icon}</div>
                    <p className="text-[10px] font-bold text-[#7f1d1d] whitespace-pre-line leading-tight">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* MAGICAL TICKET */}
            <div className="bg-white border border-[#f1d0c8] rounded-2xl p-5 flex gap-4 items-center">
              <div className="text-4xl">🎟️</div>
              <div className="flex flex-col gap-2">
                <p className="text-base font-extrabold text-[#7f1d1d]">THE MAGICAL TICKET</p>
                <p className="text-xs text-[#7f1d1d]/60">Add 3 reminders in your account. Win offers worth Rs. 750</p>
                <button className="bg-[#b91c1c] text-white text-xs font-bold px-4 py-2 rounded-full w-fit hover:bg-[#991b1b]">
                  UNLOCK NOW
                </button>
              </div>
            </div>

            {/* FOLLOW */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-[#f1d0c8] border-2 border-white"/>
                ))}
              </div>
              <p className="text-sm text-[#7f1d1d] font-medium">Follow us on social!</p>
            </div>
          </div>

          {/* DERECHA: grid fotos */}
          <div className="flex-1 grid grid-cols-2 grid-rows-3 gap-3">
            {["Roveaut","Rolutse","Bitools Crystal","Cheslds Collesonot","Sohira Cour cand3",""].map((label, i) => (
              <div key={i} className="bg-[#f1d0c8] rounded-2xl h-36 relative overflow-hidden flex items-end p-2">
                <span className="text-[10px] text-white font-bold drop-shadow">{label}</span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}