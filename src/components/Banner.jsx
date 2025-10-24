import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'
import { Autoplay, Pagination, Mousewheel, Keyboard } from 'swiper/modules'

const Banner = () => {
  return (
    <div className="h-[90vh] relative">
      <Swiper
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        mousewheel={true}
        keyboard={true}
        loop={true}
        modules={[Autoplay, Pagination, Mousewheel, Keyboard]}
        className="mySwiper"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="relative">
            <img
              className="h-[80vh] w-full object-cover filter brightness-50"
              src="https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
              alt="Electronics Collection"
            />
            <div className="absolute inset-0 flex flex-col justify-center items-start text-white px-20">
              <h2 className="text-5xl font-bold mb-4">Latest Electronics</h2>
              <p className="text-xl max-w-md mb-6">
                Discover cutting-edge technology with our newest collection of
                gadgets and devices.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition duration-300">
                Shop Now
              </button>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="relative">
            <img
              className="h-[80vh] w-full object-cover filter brightness-50"
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
              alt="Fashion Collection"
            />
            <div className="absolute inset-0 flex flex-col justify-center items-start text-white px-20">
              <h2 className="text-5xl font-bold mb-4">Trendy Fashion</h2>
              <p className="text-xl max-w-md mb-6">
                Stay stylish and elegant with our newest seasonal fashion
                arrivals.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition duration-300">
                Explore Now
              </button>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="relative">
            <img
              className="h-[80vh] w-full object-cover filter brightness-50"
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1471"
              alt="Laptop Deals"
            />
            <div className="absolute inset-0 flex flex-col justify-center items-start text-white px-20">
              <h2 className="text-5xl font-bold mb-4">Laptop Deals</h2>
              <p className="text-xl max-w-md mb-6">
                Powerful performance meets great savings on our laptop range.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition duration-300">
                Buy Now
              </button>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 4 */}
        <SwiperSlide>
  <div className="relative">
    <img
      className="h-[80vh] w-full object-cover brightness-50"
      src="https://cdn.shopify.com/s/files/1/1288/0671/files/saldi-2021_1024x1024.jpg?v=1610115452"
      alt="Fashion Collection"
    />
    
    {/* Overlay content */}
    <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-6">
      <h2 className="text-5xl font-bold mb-4  ">Home & Living</h2>
      <p className="text-xl max-w-md mb-6">
        Transform your space with our exquisite home decor and furniture collection.
      </p>
      <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg
          font-semibold transition duration-300">
        Discover More
      </button>
    </div>
  </div>
</SwiperSlide>


        
      </Swiper>
    </div>
  )
}

export default Banner
