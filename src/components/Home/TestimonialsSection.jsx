import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Ali Ahmed",
      location: "Lahore",
      comment: "The quality of Allied Salt is unmatched! My family has been using it for 2 years and we can taste the purity. Best salt in Pakistan!",
      rating: 5,
      avatar: "👨‍💼"
    },
    {
      id: 2,
      name: "Fatima Khan",
      location: "Karachi",
      comment: "As a restaurant owner, I need consistent quality. Allied Salt never disappoints. My customers always compliment the food's taste.",
      rating: 5,
      avatar: "👩‍🍳"
    },
    {
      id: 3,
      name: "Usman Raza",
      location: "Islamabad",
      comment: "I was skeptical at first, but after trying Allied Salt, I can't go back to regular salt. The natural minerals make a real difference!",
      rating: 4,
      avatar: "👨‍🏫"
    },
    {
      id: 4,
      name: "Ayesha Malik",
      location: "Rawalpindi",
      comment: "Free delivery and amazing customer service. The salt arrives well-packaged and fresh every time. Highly recommended!",
      rating: 5,
      avatar: "👩‍👧‍👦"
    },
    {
      id: 5,
      name: "Bilal Hassan",
      location: "Faisalabad",
      comment: "I run a small grocery store and Allied Salt is my best-selling salt brand. Customers keep coming back for the quality.",
      rating: 5,
      avatar: "👨‍💼"
    },
    {
      id: 6,
      name: "Sara Javed",
      location: "Multan",
      comment: "The Himalayan rock salt has improved my family's health. We feel the difference in our energy levels. Thank you Allied Salt!",
      rating: 5,
      avatar: "👩‍⚕️"
    }
  ];

  // Star rating component
  const StarRating = ({ rating }) => {
    return (
      <div className="flex justify-center mb-3">
        {[...Array(5)].map((_, index) => (
          <span
            key={index}
            className={`text-lg ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          >
            ⭐
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="flex justify-center items-center bg-green-50 px-10 py-12 md:py-16">
      <div className="w-full max-w-7xl px-4">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12">
          <div className="mb-4 md:mb-0">
            <p className="text-green-600 m-0 text-sm font-medium uppercase tracking-wide">
              Customer Reviews
            </p>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
              What Our <span className="text-green-600">Customers Say</span>
            </h3>
            <p className="text-gray-600 mt-3 max-w-2xl">
              Don't just take our word for it. Hear from thousands of satisfied customers across Pakistan.
            </p>
          </div>
          <div>
            <button 
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              type="button"
            >
              View All Reviews
            </button>
          </div>
        </div>

        {/* Swiper Carousel */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: ".testimonial-next",
              prevEl: ".testimonial-prev",
            }}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="py-4 testimonials-swiper"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="py-3 px-1 h-full">
                  <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 h-full flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    {/* Rating */}
                    <StarRating rating={testimonial.rating} />

                    {/* Comment */}
                    <div className="flex-1 w-full mb-4">
                      <div className="text-gray-700 leading-relaxed italic text-base md:text-lg mb-4">
                        "{testimonial.comment}"
                      </div>
                    </div>

                    {/* Customer Info */}
                    <div className="flex items-center justify-center space-x-3 w-full">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-xl shadow-lg">
                        {testimonial.avatar}
                      </div>
                      <div className="text-left flex-1">
                        <div className="font-semibold text-gray-900 text-base">
                          {testimonial.name}
                        </div>
                        <div className="text-green-600 flex items-center text-sm">
                          <span className="mr-1">📍</span>
                          {testimonial.location}
                        </div>
                      </div>
                    </div>

                    {/* Decorative Quote */}
                    <div className="absolute top-4 right-4 text-green-200 text-4xl opacity-40">
                      "
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button
            className="testimonial-prev absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white border border-green-200 text-green-700 hover:bg-green-50 px-2 py-2 rounded-full shadow-lg transition-all duration-200 hover:shadow-xl -ml-6 md:-ml-8 flex items-center justify-center"
            type="button"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
              <path
                fillRule="evenodd"
                d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"
              />
            </svg>
          </button>

          <button
            className="testimonial-next absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white border border-green-200 text-green-700 hover:bg-green-50 px-2 py-2 rounded-full shadow-lg transition-all duration-200 hover:shadow-xl -mr-6 md:-mr-8 flex items-center justify-center"
            type="button"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
              <path
                fillRule="evenodd"
                d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"
              />
            </svg>
          </button>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center bg-white rounded-2xl p-4 shadow-lg border border-green-100 transform hover:scale-105 transition duration-300">
            <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">10K+</div>
            <div className="text-gray-600 font-medium text-sm">Happy Families</div>
          </div>
          <div className="text-center bg-white rounded-2xl p-4 shadow-lg border border-green-100 transform hover:scale-105 transition duration-300">
            <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">4.9/5</div>
            <div className="text-gray-600 font-medium text-sm">Average Rating</div>
          </div>
          <div className="text-center bg-white rounded-2xl p-4 shadow-lg border border-green-100 transform hover:scale-105 transition duration-300">
            <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">98%</div>
            <div className="text-gray-600 font-medium text-sm">Recommend Us</div>
          </div>
          <div className="text-center bg-white rounded-2xl p-4 shadow-lg border border-green-100 transform hover:scale-105 transition duration-300">
            <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">14+</div>
            <div className="text-gray-600 font-medium text-sm">Years Trusted</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6 text-lg">
            Join thousands of satisfied customers across Pakistan
          </p>
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            🛒 Shop Premium Salt Now
          </button>
        </div>
      </div>

      {/* Custom Styles */}
      <style>
        {`
          .testimonials-swiper .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            background: #d1d5db;
            opacity: 1;
            transition: all 0.3s ease;
          }

          .testimonials-swiper .swiper-pagination-bullet-active {
            background: #16a34a;
            transform: scale(1.2);
          }

          .testimonials-swiper {
            padding: 20px 10px 50px;
          }

          .testimonials-swiper .swiper-slide {
            height: auto;
          }

          .testimonial-prev.swiper-button-disabled,
          .testimonial-next.swiper-button-disabled {
            opacity: 0.3;
            cursor: not-allowed;
          }

          .testimonial-prev.swiper-button-disabled:hover,
          .testimonial-next.swiper-button-disabled:hover {
            background: white;
            transform: translateY(-50%);
          }

          @media (max-width: 768px) {
            .testimonial-prev,
            .testimonial-next {
              display: none;
            }
          }
        `}
      </style>
    </div>
  );
};

export default TestimonialsSection;