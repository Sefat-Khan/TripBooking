export default function Card({
  image,
  specialText,
  title,
  p1,
  p2,
  p3,
  price,
  color,
}) {
  return (
    <div className="rounded-[30px] w-full max-w-[390px]">
      <div className="relative">
        {specialText && (
          <div
            className={`rounded-full px-6 py-2 bg-white text-[${color}] absolute top-6 left-6`}
          >
            <p>{specialText}</p>
          </div>
        )}
        <img
          src={image}
          alt="california"
          className="rounded-t-[30px] object-contain"
        />
      </div>
      <div className="rounded-[30px] -mt-8 relative z-20 bg-white flex flex-col gap-6 items-start border border-gray-300 p-8">
        <div>
          <h4 className="text-[24px] font-extrabold">{title}</h4>
        </div>
        <div>
          <div className="flex gap-2 text-gray-500 items-center">
            <img src="location.svg" alt="location" />
            <p>{p1}</p>
          </div>
          <div className="flex gap-8 text-gray-500 items-center mt-4">
            <div className="flex gap-2 text-gray-500 items-center">
              <img src="clock.svg" alt="clock" />
              <p>{p2}</p>
            </div>
            <div className="flex gap-2 text-gray-500 items-center">
              <img src="people.svg" alt="people" />
              <p>{p3}</p>
            </div>
          </div>
        </div>
        <div className="w-full flex md:flex-row flex-col gap-4 justify-between text-gray-500 items-center">
          <div className="flex gap-2 items-center">
            <span className="text-black text-[24px] font-extrabold">
              {price}
            </span>
            <p>/ person</p>
          </div>
          <div className="text-white">
            <button className="bg-[#0640C3] rounded-full px-4 py-2 hover:bg-[#0640C3]/80 duration-300 text-white">
              <a href="">Book Now</a>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
