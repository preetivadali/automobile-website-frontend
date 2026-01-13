import Image from "next/image";
import {
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaFacebookF,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-black text-white px-8 py-14">
      <div className="max-w-7xl mx-auto">

        {/* TOP ROW */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          <div>
            <Image
              src="/velaura_logo.png"
              alt="VELAURA"
              width={160}
              height={60}
              className="object-contain"
            />
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/20 my-12"></div>

        {/* LINK SECTIONS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-sm">

          <div>
            <h3 className="text-lg font-bold mb-4 tracking-widest">COMPANY</h3>
            <ul className="space-y-3 text-gray-300 text-sm font-medium">
  <li>
    <a
      href="/about"
      className="hover:text-white transition-colors"
    >
      About Velaura
    </a>
  </li>
  <li>
    <a
      href="/find-us"
      className="hover:text-white transition-colors"
    >
      Find us
    </a>
  </li>
  <li>
    <a
      href="/contact"
      className="hover:text-white transition-colors"
    >
      Contact
    </a>
  </li>
  <li>
    <a
      href="/careers"
      className="hover:text-white transition-colors"
    >
      Careers
    </a>
  </li>
  <li>
    <a
      href="/press"
      className="hover:text-white transition-colors"
    >
      Press
    </a>
  </li>
</ul>

          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 tracking-widest">TO RIDE</h3>
            <ul className="space-y-3 text-gray-300 text-sm font-medium">

              
               <li>
      <a href="/velaura-one" className="hover:text-white transition-colors">
        Velaura One
      </a>
    </li>
               <li>
      <a href="/velaura-two" className="hover:text-white transition-colors">
        Velaura Two
      </a>
    </li>
               <li>
      <a href="/test-drive" className="hover:text-white transition-colors">
        Test Drive
      </a>
    </li>
               <li>
      <a href="/ownership" className="hover:text-white transition-colors">
        Ownership
      </a>
    </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 tracking-widest">SERVICE</h3>
            <ul className="space-y-3 text-gray-300 text-sm font-medium">
               <li>
      <a href="/help-center" className="hover:text-white transition-colors">
        Help Center
      </a>
    </li>
              <li>
      <a href="/for-companies" className="hover:text-white transition-colors">
        For Companies
      </a>
    </li>
                 <li>
      <a href="/workshops" className="hover:text-white transition-colors">
        Workshops
      </a>
    </li>

               <li>
      <a href="/support" className="hover:text-white transition-colors">
        Support
      </a>
    </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 tracking-widest">LEGAL</h3>
            <ul className="space-y-3 text-gray-300 text-sm font-medium">
               <li>
      <a href="/terms" className="hover:text-white transition-colors">
        Terms & Conditions
      </a>
    </li>
             <li>
      <a href="/privacy" className="hover:text-white transition-colors">
        Privacy Policy
      </a>
    </li>
               <li>
      <a href="/cookie" className="hover:text-white transition-colors">
        Cookie Policy
      </a>
    </li> <li>
      <a href="/data" className="hover:text-white transition-colors">
        Data Policy
      </a>
    </li>
            </ul>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/20 my-12"></div>

        {/* BOTTOM ROW */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* SOCIAL ICONS — FINAL VERSION */}
          <div className="flex gap-4">
            {[
              { icon: FaFacebookF, link: "https://facebook.com/velaura" },
              { icon: FaInstagram, link: "https://instagram.com/velaura" },
              { icon: FaLinkedinIn, link: "https://linkedin.com/company/velaura" },
              { icon: FaXTwitter, link: "https://x.com/velaura" },
              { icon: FaYoutube, link: "https://youtube.com/@velaura" },
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-10 h-10
                  flex items-center justify-center
                  rounded-full
                  bg-white
                  text-black
                  hover:bg-gray-200
                  transition-all
                  duration-300
                  hover:scale-110
                "
              >
                <item.icon size={18} />
              </a>
            ))}
          </div>

          {/* COPYRIGHT */}
          <div className="text-gray-400 text-xs">
            © 2025 VELAURA. All rights reserved.
          </div>



        </div>

      </div>
    </footer>
  );
}
