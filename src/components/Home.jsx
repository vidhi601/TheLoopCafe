
import { ArrowRight, ArrowDown } from "lucide-react";
import cafeInterior from "../assets/cafe-interior.png";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#f8f5ef] pt-28 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        
        <div className="py-12">

          <p className="text-xs tracking-[4px] text-[#a47757] mb-7">
            WELCOME TO THE LOOP
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-[#39251c] leading-tight">
            Your little
            <br />
            escape from
            <br />
            <span className="italic text-[#a47757]">
              the ordinary.
            </span>
          </h1>

          <p className="text-[#806b5c] leading-8 mt-7 max-w-md">
            Good coffee, delicious food and beautiful moments.
            Find your favourite corner and make yourself at home.
          </p>

          <div className="flex flex-wrap items-center gap-5 mt-9">

            <a
              href="#menu"
              className="flex items-center gap-3 bg-[#4b3024] text-white px-7 py-4 rounded-full text-sm hover:bg-[#79543e] transition duration-300"
            >
              Explore Menu
              <ArrowRight size={17} />
            </a>

            <a
              href="#contact"
              className="text-[#594538] text-sm border-b border-[#a47757] pb-2"
            >
              Find Our Cafe
            </a>

          </div>

          <div className="flex items-center gap-4 mt-16">
            <div className="w-12 h-px bg-[#a47757]"></div>
            <p className="text-[10px] tracking-[3px] text-[#94745f]">
              COFFEE • FOOD • CONNECTION
            </p>
          </div>

        </div>

    
        <div className="relative">

          <div className="h-[430px] md:h-[570px] bg-[#b9a18a] rounded-t-full rounded-b-[180px] flex items-center justify-center p-8">

            <div className="border border-white/50 w-full h-full rounded-t-full rounded-b-[160px] overflow-hidden">
  <img
    src={cafeInterior}
    alt="The Loop Cafe interior"
    className="w-full h-full object-cover"
  />
</div>

          </div>

          <div className="absolute -bottom-5 -left-5 bg-white p-5 shadow-lg">
            <p className="font-serif text-xl text-[#39251c]">
              Stay a little longer.
            </p>
            <p className="text-xs text-[#94745f] mt-1">
              Your favourite cafe awaits.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Home;
