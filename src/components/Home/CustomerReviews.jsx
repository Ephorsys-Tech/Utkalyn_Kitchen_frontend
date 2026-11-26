
import { useRef } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Regular Customer",
    initial: "P",
    review:
      "The food is always fresh and delicious. The subscription makes my daily meals so convenient. I absolutely love the taste and quality!",
  },
  {
    id: 2,
    name: "Rahul Das",
    role: "Working Professional",
    initial: "R",
    review:
      "Great taste, timely delivery, and flexible plans. It has made my busy workdays much easier. Highly recommended!",
  },
  {
    id: 3,
    name: "Sneha Patel",
    role: "Regular Customer",
    initial: "S",
    review:
      "I love the variety of meals and the quality. Being able to skip a meal whenever needed is a big plus!",
  },
  {
    id: 4,
    name: "Amit Kumar",
    role: "Monthly Subscriber",
    initial: "A",
    review:
      "The meals are delicious and the portions are satisfying. It is a great option for convenient everyday food.",
  },
  {
    id: 5,
    name: "Neha Singh",
    role: "Regular Customer",
    initial: "N",
    review:
      "Fresh ingredients, wonderful taste, and reliable service. I really enjoy having my meals sorted every day.",
  },
  {
    id: 6,
    name: "Arjun Mehta",
    role: "Working Professional",
    initial: "A",
    review:
      "The flexible subscription is my favourite feature. The food quality is consistently good, and the service makes life easier.",
  },
];

const CustomerReviews = () => {
  const sliderRef = useRef(null);

  const slide = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector(".review-card");
    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = 24;

    slider.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white px-5 py-10 sm:px-8 lg:px-14 xl:px-20">

      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <span className="text-sm font-bold uppercase tracking-[3px] text-[#F59E0B]">
          Customer Reviews
        </span>

        <h2 className="mt-3 text-3xl font-extrabold text-[#242424] sm:text-4xl lg:text-5xl">
          What Our Customers{" "}
          <span className="text-[#F59E0B]">Say</span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
          Real experiences and happy moments. See why our customers
          love enjoying fresh meals with us.
        </p>
      </motion.div>

      {/* Carousel */}
      <div className="relative">

        {/* Review Cards */}
        <div
          ref={sliderRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.12,
              }}
              className="review-card group flex min-h-[260px] w-full shrink-0 snap-start flex-col justify-between rounded-2xl border border-orange-100 bg-[#FFF9EF] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F59E0B]/50 hover:shadow-lg hover:shadow-orange-100/70 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              {/* Quote and Rating */}
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-[#F59E0B]">
                    {[...Array(5)].map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        size={16}
                        fill="currentColor"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>

                  <Quote
                    size={30}
                    className="text-[#F59E0B]/40 transition-transform duration-300 group-hover:rotate-12"
                  />
                </div>

                {/* Review Text */}
                <p className="mt-6 text-sm leading-7 text-gray-600">
                  "{review.review}"
                </p>
              </div>

              {/* Customer Details */}
              <div className="mt-7 flex items-center gap-3 border-t border-orange-100 pt-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-white bg-[#F59E0B] text-lg font-bold text-white shadow-sm">
                  {review.initial}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#242424]">
                    {review.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {review.role}
                  </p>
                </div>

                <div className="ml-auto text-xs font-bold text-[#E99512]">
                  0{review.id}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label="Previous reviews"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-orange-200 bg-white text-[#E99512] transition-all duration-300 hover:border-[#F59E0B] hover:bg-[#F59E0B] hover:text-white"
          >
            <ChevronLeft size={21} />
          </button>

          <button
            type="button"
            onClick={() => slide(1)}
            aria-label="Next reviews"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F59E0B] text-white shadow-md shadow-orange-200 transition-all duration-300 hover:bg-[#E99512] hover:shadow-lg"
          >
            <ChevronRight size={21} />
          </button>
        </div>

      </div>

      {/* Bottom Message */}
      <div className="mt-9 text-center">
        <p className="text-sm text-gray-500">
          Made fresh for you, loved by everyone.
          <span className="ml-1 font-bold text-[#E99512]">
            Every single day!
          </span>
        </p>
      </div>

    </section>
  );
};

export default CustomerReviews;
