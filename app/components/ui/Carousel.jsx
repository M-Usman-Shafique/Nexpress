// app/components/ui/Carousel.jsx
import { InfiniteMovingCards } from "./infinite-moving-cards";

function Carousel() {
    const testimonials = [
        {
          quote: "The only limit to our realization of tomorrow is our doubts of today.",
          name: "Franklin D. Roosevelt",
          title: "32nd President of the United States"
        },
        {
          quote: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
          name: "Winston Churchill",
          title: "Former Prime Minister of the United Kingdom"
        },
        {
          quote: "In the end, we will remember not the words of our enemies, but the silence of our friends.",
          name: "Martin Luther King Jr.",
          title: "Civil Rights Leader"
        },
        {
          quote: "The best way to predict the future is to invent it.",
          name: "Alan Kay",
          title: "Computer Scientist"
        },
        {
          quote: "The purpose of our lives is to be happy.",
          name: "Dalai Lama",
          title: "Spiritual Leader"
        },
        {
          quote: "It is not the strongest of the species that survive, nor the most intelligent, but the one most responsive to change.",
          name: "Charles Darwin",
          title: "Naturalist"
        }
    ];
      
    return (
        <div>
            <div className="h-[40rem] rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden">
                <InfiniteMovingCards
                    items={testimonials}
                    direction="right"
                    speed="slow"
                />
            </div>
        </div>
    );
}

export default Carousel;