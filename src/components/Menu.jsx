
import { ArrowUpRight } from "lucide-react";

import parathaBurger from "../assets/parantha-burger.png";
import coldCoffee from "../assets/Cold-Coffee.png";
import momos from "../assets/Momos.png";
import cornSandwich from "../assets/Corn-Sandwich.png";

function Menu() {
  const menuItems = [
    {
      name: "Paratha Burger",
      category: "OUR FAVOURITES",
      image: parathaBurger,
    },
    {
      name: "Cold Coffee",
      category: "COFFEE & MORE",
      image: coldCoffee,
    },
    {
      name: "Momos",
      category: "QUICK BITES",
      image: momos,
    },
    {
      name: "Corn Sandwich",
      category: "FRESH & DELICIOUS",
      image: cornSandwich,
    },
  ];

  return (
    <section
      id="menu"
      className="bg-[#eee7dc] py-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-xs tracking-[4px] text-[#a47757]">
            SOMETHING FOR EVERY CRAVING
          </p>

          <h2 className="text-5xl md:text-6xl font-serif text-[#39251c] mt-5">
            Our <span className="italic text-[#a47757]">Menu</span>
          </h2>

          <p className="text-[#806b5c] mt-5 max-w-lg mx-auto leading-7">
            From comforting bites to refreshing coffee,
            there's always something waiting for you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <div key={item.name} className="group">

              <div className="relative h-[320px] bg-[#b9a18a] overflow-hidden flex items-center justify-center p-5">

                <img
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-4 border border-white/40 pointer-events-none"></div>

                <span className="absolute top-6 left-6 text-white text-xs z-10">
                  0{index + 1}
                </span>

                <div className="absolute bottom-6 right-6 w-11 h-11 rounded-full bg-[#f8f5ef] flex items-center justify-center text-[#4b3024] group-hover:bg-[#4b3024] group-hover:text-white transition duration-300 z-10">
                  <ArrowUpRight size={19} />
                </div>

              </div>

              <div className="pt-6">
                <p className="text-[10px] tracking-[3px] text-[#a47757]">
                  {item.category}
                </p>

                <h3 className="text-2xl font-serif text-[#39251c] mt-2 group-hover:text-[#a47757] transition-colors">
                  {item.name}
                </h3>
              </div>

            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <p className="font-serif italic text-2xl text-[#806b5c]">
            Good food. Good mood. Good company.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Menu;
