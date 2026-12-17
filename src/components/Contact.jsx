
import {
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
function Contact() {
  return (
    <>
      <section
        id="contact"
        className="bg-[#3f2b21] text-[#f8f5ef] py-24 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">

          {/* Left Content */}
          <div>
            <p className="text-xs tracking-[4px] text-[#c5a58a]">
              WE WOULD LOVE TO SEE YOU
            </p>

            <h2 className="text-5xl md:text-7xl font-serif mt-7 leading-tight">
              Let's make
              <br />
              <span className="italic text-[#c5a58a]">
                memories.
              </span>
            </h2>

            <p className="text-[#d2c1b2] mt-8 max-w-md leading-8">
              Good coffee tastes even better with good company.
              Come visit us and make your everyday moments special.
            </p>
          </div>

          {/* Right Contact Links */}
          <div className="flex flex-col justify-center gap-9">

            <a
              href="https://www.instagram.com/theloopcafe_/"
              target="_blank"
              rel="noreferrer"
              className="flex justify-between items-center border-b border-white/20 pb-6 group"
            >
              <div className="flex items-center gap-5">

                <div>
                  <p className="text-xs tracking-widest text-[#c5a58a]">
                    FOLLOW US
                  </p>
                  <p className="text-lg mt-2">
                    @theloopcafe_
                  </p>
                </div>
              </div>

              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>

            <a
              href="https://wa.me/918126484349"
              target="_blank"
              rel="noreferrer"
              className="flex justify-between items-center border-b border-white/20 pb-6 group"
            >
              <div className="flex items-center gap-5">
                <Phone size={24} className="text-[#c5a58a]" />

                <div>
                  <p className="text-xs tracking-widest text-[#c5a58a]">
                    CONTACT US
                  </p>
                  <p className="text-lg mt-2">
                    08126 484349
                  </p>
                </div>
              </div>

              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>

            <a
              href="https://maps.app.goo.gl/P1MNnRTxfzWLdcq5A"
              target="_blank"
              rel="noreferrer"
              className="flex justify-between items-center border-b border-white/20 pb-6 group"
            >
              <div className="flex items-center gap-5">
                <MapPin size={24} className="text-[#c5a58a]" />

                <div>
                  <p className="text-xs tracking-widest text-[#c5a58a]">
                    VISIT OUR CAFE
                  </p>
                  <p className="text-lg mt-2">
                    Get Directions
                  </p>
                </div>
              </div>

              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#302018] text-[#c5a58a] px-6 md:px-12 py-8">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">

          <h3 className="font-serif text-2xl text-[#f8f5ef]">
            The Loop Cafe
          </h3>

          <p className="text-xs">
            © {new Date().getFullYear()} The Loop Cafe. All rights reserved.
          </p>

          <a
            href="#home"
            className="text-xs tracking-widest hover:text-white transition-colors"
          >
            BACK TO TOP ↑
          </a>

        </div>

      </footer>
    </>
  );
}

export default Contact;
