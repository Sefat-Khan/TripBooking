export default function Footer() {
  return (
    <div>
      <footer className="px-6 md:px-10 lg:px-16 pb-6 pt-16 bg-[#063ec2] text-white">
        {/* Top Section   */}
        <div className="flex justify-between items-center flex-wrap">
          {/* Logo + Info */}
          <div className="flex flex-col gap-8 items-start mb-6 md:mb-0">
            <img src="images/logo2.svg" alt="logo" className="h-[88px]" />

            <div>
              <p className="text-sm text-gray-200">
                Dive into local recommendations for a truly authentic
              </p>
              <p>experience.</p>
            </div>

            <div>
              <p className="flex items-center text-sm">
                <img src="whatsapp.svg" alt="whatsapp" className="w-5" />
                <span className="ml-2">Need help? Call us</span>
              </p>
              <p className="text-lg font-bold mt-2">+1 (123) 456-7890</p>
            </div>
          </div>

          <div className="flex gap-24 items-center">
            {/* Company */}
            <div>
              <h4 className="text-lg font-bold">Company</h4>
              <ul className="text-sm text-gray-300 mt-4 flex flex-col gap-3">
                <li>
                  <a href="#" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Community Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Jobs & Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Our Awards
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-bold">Services</h4>
              <ul className="text-sm text-gray-300 mt-4 flex flex-col gap-3">
                <li>
                  <a href="#" className="hover:text-white">
                    Tour Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Tour Booking
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Hotel Booking
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Ticket Booking
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Rental Services
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter + Payments */}
          <div className="flex flex-col gap-8 mt-4 sm:mt-0">
            {/* Newsletter */}
            <div>
              <p className="mb-3 text-lg">Newsletter</p>
              <div className="flex items-center bg-white rounded-full overflow-hidden">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-2 w-full text-black outline-none"
                />
                <button className="bg-[#fab325] px-4 py-2 text-white whitespace-nowrap cursor-pointer hover:bg-[#e0a01b]/50 transition duration-300">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Payments */}
            <div>
              <p className="mb-3 text-lg">Payments</p>
              <div className="flex flex-wrap gap-3">
                <img src="paypalw.svg" alt="paypal" className="h-6" />
                <img src="stripw.svg" alt="stripe" className="h-6" />
                <img src="master.svg" alt="master" className="h-6" />
                <img src="skrill.svg" alt="skrill" className="h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-300 text-center md:text-left">
            © 2024 Travila Inc. All rights reserved.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <p className="text-base font-semibold">Follow us</p>
            <div className="flex gap-3">
              <a href="#" className="rounded-full bg-[#183396] p-2 border">
                <img src="images/instra.svg" className="w-4" />
              </a>
              <a href="#" className="rounded-full bg-[#183396] p-2 border">
                <img src="images/facebook.svg" className="w-4" />
              </a>
              <a href="#" className="rounded-full bg-[#183396] p-2 border">
                <img src="images/x.svg" className="w-4" />
              </a>
              <a href="#" className="rounded-full bg-[#183396] p-2 border">
                <img src="images/youtube.svg" className="w-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
