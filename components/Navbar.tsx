import { Search, ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full bg-[#fff5f2] shadow-sm">
      
      {/* 🔝 TOP BAR */}
      <div className="flex items-center justify-between px-10 py-4">
        
        {/* LOGO */}
        <h1 className="text-3xl font-extrabold text-[#7f1d1d]">
          Dakingo
        </h1>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6 text-[#7f1d1d]">
          
          {/* SEARCH */}
          <div className="flex items-center border rounded-full px-4 py-1 bg-white">
            <Search size={16} className="text-[#7f1d1d]" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none px-2 text-sm text-[#7f1d1d] placeholder:text-[#7f1d1d]"
            />
            <button className="bg-[#b91c1c] text-white p-1 rounded-full ml-2">
              <Search size={14} />
            </button>
          </div>

          {/* CART */}
          <ShoppingCart className="text-[#7f1d1d]" />

          {/* LOGIN */}
          <span className="text-sm font-semibold cursor-pointer">
            Login/Signup
          </span>
        </div>
      </div>

      {/* 🔽 BOTTOM BAR */}
      <div className="flex items-center justify-between px-10 py-3 border-t border-[#f1d5d0]">
        
        {/* MENU */}
        <ul className="flex gap-8 text-sm font-semibold text-[#7f1d1d]">
          <li className="cursor-pointer hover:text-[#b91c1c]">Cakes</li>
          <li className="cursor-pointer hover:text-[#b91c1c]">Theme Cakes</li>
          <li className="cursor-pointer hover:text-[#b91c1c]">Desserts</li>
          <li className="cursor-pointer hover:text-[#b91c1c]">Birthday</li>
          <li className="cursor-pointer hover:text-[#b91c1c]">Hampers</li>
          <li className="cursor-pointer hover:text-[#b91c1c]">Anniversary</li>
          <li className="cursor-pointer hover:text-[#b91c1c]">Occasions</li>
        </ul>

        {/* BUTTON */}
        <button className="bg-[#b91c1c] text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-[#991b1b]">
          ORDER NOW
        </button>
      </div>
    </nav>
  );
}