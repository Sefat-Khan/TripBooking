export default function AllPayment() {
  return (
    <div>
      <section className="bg-[#fafafa] my-16 md:my-24 py-16">
        <div className="container mx-auto px-6">
          <div
            className="
      grid 
      grid-cols-2 
      sm:grid-cols-3 
      md:grid-cols-4 
      lg:grid-cols-7 
      gap-6 
      items-center 
      justify-items-center
    "
          >
            <img
              src="paypal.svg"
              alt="paypal"
              className="h-6 md:h-8 object-contain"
            />
            <img
              src="strip.svg"
              alt="stripe"
              className="h-6 md:h-8 object-contain"
            />
            <img
              src="payoneer.svg"
              alt="payoneer"
              className="h-6 md:h-8 object-contain"
            />
            <img
              src="visa.svg"
              alt="visa"
              className="h-6 md:h-8 object-contain"
            />
            <img
              src="cashApp.svg"
              alt="cashapp"
              className="h-6 md:h-8 object-contain"
            />
            <img
              src="bitcoin.svg"
              alt="bitcoin"
              className="h-6 md:h-8 object-contain"
            />
            <img
              src="discon.svg"
              alt="discover"
              className="h-6 md:h-8 object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
