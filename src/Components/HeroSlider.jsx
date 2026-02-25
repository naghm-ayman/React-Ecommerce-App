import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Link } from 'react-router';

export default function HeroSlider() {
  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={30}
      loop={true}
      pagination={{
        clickable: true,
      }}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      navigation={true}
      modules={[Pagination, Navigation, Autoplay]}
      className="mySwiper my-4 rounded-lg bg-gray-100 shadow-lg md:my-6"
    >
      <SwiperSlide>
        <div className="flex flex-col items-center justify-around gap-5 px-6 py-5 md:flex-row">
          <div className="text-center md:w-[500px] md:text-left">
            <p className="text-xl">We Introduce</p>
            <h1 className="my-2 text-2xl font-extrabold md:text-4xl">
              All Men & Women Fashion You need in One Place...
            </h1>
            <h5 className="mb-8 mt-2">
              Explore what we have in the Fashion deparment
            </h5>
            <Link to='category/mens-shirts' className="btn py-2 px-3">Shop Now</Link>
          </div>
          <div className="w-3xs md:w-md">
            <img src="../images/HeroFashion.png" alt="Hero-Fashion" />
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="flex flex-col items-center justify-around gap-5 px-6 py-5 md:flex-row">
          <div className="w-3xs md:w-md">
            <img src="../images/HeroGrocery.png" alt="Hero-Grocery" />
          </div>
          <div className="text-center md:w-[500px] md:text-left">
            <p className="text-xl">We Introduce</p>
            <h1 className="my-2 text-2xl font-extrabold md:text-4xl">
              All Groceries You need in One Place...
            </h1>
            <h5 className="mb-8 mt-2">
              Explore what we have in the Groceries deparment
            </h5>
            <Link to='category/groceries' className="btn py-2 px-3">Shop Now</Link>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="flex flex-col items-center justify-around gap-5 px-6 py-5 md:flex-row">
          <div className="text-center md:w-[500px] md:text-left">
            <p className="text-xl">We Introduce</p>
            <h1 className="my-2 text-2xl font-extrabold md:text-4xl">
              All Appliances & Electronics You need in One Place...
            </h1>
            <h5 className="mb-8 mt-2">
              Explore what we have in the Appliances & Electronics deparment
            </h5>
            <Link to='category/smartphones' className="btn py-2 px-3">Shop Now</Link>
          </div>
          <div className="w-3xs md:w-md">
            <img src="../images/HeroAppliances.webp" alt="Hero-Tech" />
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="flex flex-col items-center justify-around gap-5 px-6 py-5 md:flex-row">
          <div className="w-3xs md:w-lg">
            <img src="../images/HeroFurniture.png" alt="Hero-Furniture" />
          </div>
          <div className="text-center md:w-[500px] md:text-left">
            <p className="text-xl">We Introduce</p>
            <h1 className="my-2 text-2xl font-extrabold md:text-4xl">
              All Furniture You need in One Place...
            </h1>
            <h5 className="mb-8 mt-2">
              Explore what we have in the Furniture deparment
            </h5>
            <Link to='category/furniture' className="btn py-2 px-3">Shop Now</Link>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
}
