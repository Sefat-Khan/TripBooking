export default function Popular_destination() {
  return (
    <div>
      <section className="container mx-auto bg-white flex justify-center">
        <div className="w-[80%]">
          <div>
            <h2 className="text-[30px] md:text-[52px] font-bold">
              Popular Destinations
            </h2>
            <p className="text-[14px] md:text-[20px] text-gray-400">
              Favorite destinations based on customer reviews
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-[24px] p-3 h-[305px] w-fit border border-gray-200 shadow-lg">
              <div className="rounded-[24px]">
                <img
                  className="object-contain w-full h-full rounded-[24px]"
                  src="venice.svg"
                  alt="venice"
                />
              </div>
              <div className="flex justify-between items-center mt-4">
                <div>
                  <h3 className="mb-2 extrabold text-[18px]">Venice</h3>
                  <p className="text-[14px] text-gray-400">358 Tours</p>
                </div>
                <div className="object-contain self-end cursor-pointer">
                  <img src="images/right.svg" alt="right" />
                </div>
              </div>
            </div>

            <div className="rounded-[24px] p-3 h-[305px] w-fit border border-gray-200 shadow-lg">
              <div className="rounded-[24px]">
                <img
                  className="object-contain w-full h-full rounded-[24px]"
                  src="amsterd.svg"
                  alt="amsterdam"
                />
              </div>
              <div className="flex justify-between items-center mt-4">
                <div>
                  <h3 className="mb-2 extrabold text-[18px]">Venice</h3>
                  <p className="text-[14px] text-gray-400">358 Tours</p>
                </div>
                <div className="object-contain self-end cursor-pointer">
                  <img src="right.svg" alt="right" />
                </div>
              </div>
            </div>

            <div className="rounded-[24px] p-3 h-[305px] w-fit border border-gray-200 shadow-lg">
              <div className="rounded-[24px]">
                <img
                  className="object-contain w-full h-full rounded-[24px]"
                  src="budapes.svg"
                  alt="budapest"
                />
              </div>
              <div className="flex justify-between items-center mt-4">
                <div>
                  <h3 className="mb-2 extrabold text-[18px]">Venice</h3>
                  <p className="text-[14px] text-gray-400">358 Tours</p>
                </div>
                <div className="object-contain self-end cursor-pointer">
                  <img src="right.svg" alt="right" />
                </div>
              </div>
            </div>

            <div className="rounded-[24px] p-3 h-[305px] w-fit border border-gray-200 shadow-lg">
              <div className="rounded-[24px]">
                <img
                  className="object-contain w-full h-full rounded-[24px]"
                  src="lisbon.svg"
                  alt="lisbon"
                />
              </div>
              <div className="flex justify-between items-center mt-4">
                <div>
                  <h3 className="mb-2 extrabold text-[18px]">Venice</h3>
                  <p className="text-[14px] text-gray-400">358 Tours</p>
                </div>
                <div className="object-contain self-end cursor-pointer">
                  <img src="right.svg" alt="right" />
                </div>
              </div>
            </div>

            <div className="rounded-[24px] p-3 h-[305px] w-fit border border-gray-200 shadow-lg">
              <div className="rounded-[24px]">
                <img
                  className="object-contain w-full h-full rounded-[24px]"
                  src="london.svg"
                  alt="london"
                />
              </div>
              <div className="flex justify-between items-center mt-4">
                <div>
                  <h3 className="mb-2 extrabold text-[18px]">Venice</h3>
                  <p className="text-[14px] text-gray-400">358 Tours</p>
                </div>
                <div className="object-contain self-end cursor-pointer">
                  <img src="right.svg" alt="right" />
                </div>
              </div>
            </div>

            <div className="rounded-[24px] p-3 h-[305px] w-fit border border-gray-200 shadow-lg">
              <div className="rounded-[24px]">
                <img
                  className="object-contain w-full h-full rounded-[24px]"
                  src="ottawa.svg"
                  alt="ottawa"
                />
              </div>
              <div className="flex justify-between items-center mt-4">
                <div>
                  <h3 className="mb-2 extrabold text-[18px]">Venice</h3>
                  <p className="text-[14px] text-gray-400">358 Tours</p>
                </div>
                <div className="object-contain self-end cursor-pointer">
                  <img src="right.svg" alt="right" />
                </div>
              </div>
            </div>

            <div className="rounded-[24px] p-3 h-[305px] w-fit border border-gray-200 shadow-lg">
              <div className="rounded-[24px]">
                <img
                  className="object-contain w-full h-full rounded-[24px]"
                  src="paris.svg"
                  alt="paris"
                />
              </div>
              <div className="flex justify-between items-center mt-4">
                <div>
                  <h3 className="mb-2 extrabold text-[18px]">Venice</h3>
                  <p className="text-[14px] text-gray-400">358 Tours</p>
                </div>
                <div className="object-contain self-end cursor-pointer">
                  <img src="right.svg" alt="right" />
                </div>
              </div>
            </div>

            <div className="bg-[#0640C3] w-[282px] text-white rounded-[24px] p-6 h-[305px] border border-gray-200 shadow-lg">
              <div className="rounded-[24px]">
                <h4 className="text-[24px] font-extrabold">
                  Crafting Your Perfect Travel Experience
                </h4>
              </div>

              <div className="bg-[#FAB326] flex justify-between items-center mt-12 p-4 rounded-[24px]">
                <div className="text-[16px] font-bold">
                  <h3 className="mb-2">Browser</h3>
                  <p className="text-[14px]">All destinations</p>
                </div>
                <div className="object-contain cursor-pointer">
                  <img src="right.svg" alt="right" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
