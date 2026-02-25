import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import { Navigation, Autoplay } from 'swiper/modules';
import { useQuery } from '@tanstack/react-query';
import { getProductByCategory } from '../Services/productApi';
import ProductItems from './ProductItems';
import Loader from '../Ui/Loader';

export default function SectionSlider({ category }) {
  const { data: productsData, isLoading } = useQuery({
    queryKey: ['products', category],
    queryFn: () => getProductByCategory(category),
  });

  return (
    <div className="my-20 md:my-40">
      <h3 className="capitalize h3">{category.replace('-', ' ')}</h3>
      <p className="border-b border-gray-300 pb-8">
        All {category.replace('-', ' ')} You need in one place only
      </p>

      <Swiper
        spaceBetween={20}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation={true}
        modules={[Navigation, Autoplay]}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 5,
          },
        }}
        className="mySwiper"
      >
        {isLoading ? (
          <Loader />
        ) : (
          productsData?.products?.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductItems product={product} />
            </SwiperSlide>
          ))
        )}
      </Swiper>
    </div>
  );
}
