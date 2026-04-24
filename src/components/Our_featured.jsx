import { useEffect } from "react";
import Card from "./Card";

export default function Our_featured() {
  useEffect(() => {
    const swiper = new Swiper(".swiper", {
      slidesPerView: 3,
      spaceBetween: 20,

      loop: false,

      speed: 700,

      grabCursor: true,

      navigation: {
        nextEl: ".next",
        prevEl: ".prev",
      },

      slideToClickedSlide: true,

      breakpoints: {
        0: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
      },
    });
  }, []);
  return (
    <div>
      <section className="container mx-auto bg-white flex justify-center mt-24">
        <div className="w-[80%]">
          <div className="flex sm:flex-row flex-col justify-between items-center">
            <div>
              <h2 className="text-[24px] sm:text-[30px] md:text-[52px] font-bold">
                Our Featured Tours
              </h2>
              <p className="text-[14px] md:text-[20px] text-gray-400">
                Favorite destinations based on customer reviews
              </p>
            </div>
            <div className="self-end">
              <button className="prev bg-gray-300 rounded-full p-3">
                <img src="left.svg" alt="left" />
              </button>

              <button className="next bg-gray-300 rounded-full p-3 ml-2">
                <img src="right2.svg" alt="right" />
              </button>
            </div>
          </div>

          {/* SWIPER */}

          <div className="mt-16 flex swiper">
            <div className="swiper-wrapper">
              {/* Slide */}

              <div className="swiper-slide">
                {/* card1 */}

                <Card
                  image="calofornia.svg"
                  specialText="Top Rated"
                  title="California Sunset/Twilight Boat Cruise"
                  p1="Manchester, England"
                  p2="2 days 3 nights"
                  p3="4-6 guest"
                  price="$48.25"
                  color="#FAB326"
                />
              </div>

              <div className="swiper-slide">
                {/* card2 */}

                <Card
                  image="nyc.svg"
                  specialText="Best Sale"
                  title="NYC: Food Tastings and
Culture Tour"
                  p1="Manchester, England"
                  p2="3 days 3 nights"
                  p3="4-6 guest"
                  price="$17.32"
                  color="#55c976"
                />
              </div>

              <div className="swiper-slide">
                {/* card3 */}

                <Card
                  image="grandCanion.svg"
                  specialText="25% off"
                  title="Grand Canyon Horseshoe
Bend 2 days"
                  p1="Manchester, England"
                  p2="7 days 6 nights"
                  p3="4-6 guest"
                  price="$15.63"
                  color="#FAB326"
                />
              </div>

              <div className="swiper-slide">
                {/* card4 */}

                <Card
                  image="calofornia.svg"
                  specialText="Top Rated"
                  title="California Sunset/Twilight Boat Cruise"
                  p1="Manchester, England"
                  p2="2 days 3 nights"
                  p3="4-6 guest"
                  price="$48.25"
                  color="#FAB326"
                />
              </div>

              <div className="swiper-slide">
                {/* card5 */}

                <Card
                  image="nyc.svg"
                  specialText="Best Sale"
                  title="NYC: Food Tastings and
Culture Tour"
                  p1="Manchester, England"
                  p2="3 days 3 nights"
                  p3="4-6 guest"
                  price="$17.32"
                  color="#55c976"
                />
              </div>

              <div className="swiper-slide">
                {/* card6 */}

                <Card
                  image="grandCanion.svg"
                  specialText="25% off"
                  title="Grand Canyon Horseshoe
Bend 2 days"
                  p1="Manchester, England"
                  p2="7 days 6 nights"
                  p3="4-6 guest"
                  price="$15.63"
                  color="#FAB326"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
