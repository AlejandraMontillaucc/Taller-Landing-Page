export default function Footer() {
  return (
    <section className="px-10 py-10">

      <div className="bg-[#fff5f2] rounded-[30px] p-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* LOGO */}
          <div>
            <h2 className="text-2xl font-extrabold text-[#7f1d1d]">
              Dakingo
            </h2>
            <p className="text-sm mt-3 text-[#7f1d1d]/70">
              Your trusted online bakery delivering happiness in every bite.
            </p>
          </div>

          {/* ABOUT */}
          <div>
            <h3 className="font-bold text-[#7f1d1d] mb-3">ABOUT</h3>
            <ul className="text-sm space-y-2 text-[#7f1d1d]/70">
              <li>Our Story</li>
              <li>Careers</li>
              <li>Blogs</li>
              <li>Offers</li>
            </ul>
          </div>

          {/* HELP */}
          <div>
            <h3 className="font-bold text-[#7f1d1d] mb-3">HELP</h3>
            <ul className="text-sm space-y-2 text-[#7f1d1d]/70">
              <li>Contact Us</li>
              <li>FAQs</li>
              <li>Track Order</li>
              <li>Shipping</li>
            </ul>
          </div>

          {/* SUBSCRIBE */}
          <div>
            <h3 className="font-bold text-[#7f1d1d] mb-3">SUBSCRIBE</h3>
            <p className="text-sm text-[#7f1d1d]/70 mb-3">
              Get latest updates and offers
            </p>

            <div className="flex bg-white rounded-full overflow-hidden border border-[#f1d0c8]">
              <input
                type="text"
                placeholder="Enter email"
                className="px-4 py-2 text-sm outline-none flex-1"
              />
              <button className="bg-[#b91c1c] px-4 text-white text-sm font-bold">
                GO
              </button>
            </div>
          </div>

        </div>

        {/* LINEA */}
        <div className="border-t border-[#f1d0c8] my-6"/>

        {/* COPYRIGHT */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-[#7f1d1d]/70">
          <p>© 2024 Dakingo. All rights reserved.</p>

          <div className="flex gap-4 mt-2 md:mt-0">
            <span className="cursor-pointer">Privacy Policy</span>
            <span className="cursor-pointer">Terms</span>
          </div>
        </div>

      </div>

    </section>
  );
}