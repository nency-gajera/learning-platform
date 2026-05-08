import { faHome } from "@fortawesome/free-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import React from "react"
import { Link } from "react-router-dom"

import element1 from "../assets/element-01.png"
import element2 from "../assets/element-02.png"
import element3 from "../assets/element-03.png"
import element4 from "../assets/element-04.png"
import element5 from "../assets/element-05.png"
import element6 from "../assets/element-06.png"

import featureImage01 from "../assets/features-icon1.png"
import featureImage02 from "../assets/features-icon2.png"
import featureImage03 from "../assets/features-icon3.png"

import whychooseusimg from "../assets/about-img.png"

import chooseImg01 from "../assets/choose-icon1.png"
import chooseImg02 from "../assets/choose-icon2.png"
import chooseImg03 from "../assets/choose-icon3.png"
import chooseImg04 from "../assets/choose-icon4.png"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"

import testiImage01 from "../assets/testi-img1.png"
import testiImage02 from "../assets/testi-img2.png"
import testiImage03 from "../assets/testi-img3.png"

import quoteImg from "../assets/quote-icon.png"

export default function About() {

  const testimonials = [
    {
      ratings: 4.5,
      text: `"I've taken several courses through, and each one has exceeded my expectations. I've gained valuable skills that have helped me advance in my career. Highly recommend!"`,
      author: "John D.",
      role: "Graphic Designer",
      img: testiImage01
    },
    {
      ratings: 4.5,
      text: `"I was initially skeptical about online learning, but changed my prespective completely. The courses are well-designed, and the flexibillty to learn at my own pace is invaluable."`,
      author: "Sarah L.",
      role: "UI/UX Designer",
      img: testiImage02
    },
    {
      ratings: 4.5,
      text: `"The courses are fantastic! The instructors are very knowledgeable, and the content is easy to follow. I recommend it to anyone looking to upskill."`,
      author: "John Doe",
      role: "Front End Developer",
      img: testiImage03
    },
  ]

  return (
    <>
      <div className="section-banner bg-[#f3f9ff] h-[400px] py-[50px] lg:py-[90px] flex flex-col justify-center items-center relative">
        <h1 className="chakrapetch-font font-bold text-5xl lg:text-6xl mb-5 text-[#222e48]">About Us</h1>
        <ul className="flex items-center gap-2">
          <li className="cursor-pointer">
            <Link to="/">
              <FontAwesomeIcon icon={faHome} className="pr-1" />
              <span className="text-sm xl:text-md text-[#404a60]">Home</span>
            </Link>
          </li>
          /
          <li>
            <Link to="/About">
              <span className="text-sm xl:text-md text-[#f37739]">About Us</span>
            </Link>
          </li>
        </ul>

        <img src={element1} alt="shape-image" className="element1 shape1 absolute left-30 top-30 object-contain hidden md:block" />
        <img src={element2} alt="shape-image" className="element2 shape2 absolute left-20 top-60 object-contain hidden md:block" />
        <img src={element3} alt="shape-image" className="element3 shape3 absolute right-96 bottom-10 z-2 object-contain hidden lg:block" />
        <img src={element4} alt="shape-image" className="element4 shape4 absolute right-30 bottom-30 z-2 object-contain hidden lg:block" />
        <img src={element5} alt="shape-image" className="element5 shape5 absolute right-30 bottom-70 w-[20px] h-[20px] hidden sm:flex" />
        <img src={element5} alt="shape-image" className="element5 shape6 absolute left-10 bottom-50 w-[25px] h-[25px] hidden sm:flex" />
      </div>

      <div className="learning relative px-[2%] lg:px-[12%] sm:px-[8%] py-[50px] lg:py-[90px]">
        <div className="course-content z-2 pt-10 lg:pt-0 flex justify-between items-center flex-col lg:flex-row w-full gap-3">
          <h2 className="text-[#222e48] text-2xl sm:text-4xl md:leading-10 sora-font font-semibold lg:w-[50%]">
            Build better growth skills, faster. Ignite Your Learning Journey
          </h2>
          <div className="lg:w-[50%] w-full">
            <p className="text-[#576070] text-sm pb-2">Explore new skills, deepen existing passions, and get lost in creativity. What you find just might...</p>
            <Link to="/Courses">

              <button
                className="btn font-medium text-[#076cdb] hover:text-black rounded-full w-fit text-sm cursor-pointer transition-colors duration-300" 
                type="submit"
                >Read More <i className="bi bi-arrow-up-right ps-2"></i></button>
            </Link>
          </div>

        </div>


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-[60px]">
          <div className="feature-item hover:bg-[#066dca] group flex items-center justify-center flex-col bg-white shadow-xl rounded-xl py-12 px-5 transition-all duration-300">
            <div className="feature-icon bg-[#f3f9ff] rounded-[50%] w-[90px] h-[90px] p-5 flex justify-center items-center">
              <img src={featureImage01} alt="feature-icon" className="" />
            </div>
            <div className="feature-info pt-8 text-center">
              <h4 className="text-[#222e48] sora-font pb-2 text-xl font-semibold group-hover:text-white">
                Learn the latest skills
              </h4>
              <p className="text-[#576070] text-sm group-hover:text-white">
                Quality education shouldn't break the bank. We offer competitive pricing and payment... 
              </p>
            </div>
          </div>
          <div className="feature-item hover:bg-[#066dca] group flex items-center justify-center flex-col bg-white shadow-xl rounded-xl py-12 px-5 transition-all duration-300">
            <div className="feature-icon bg-[#f3f9ff] rounded-[50%] w-[90px] h-[90px] p-5 flex justify-center items-center">
              <img src={featureImage02} alt="feature-icon" className="" />
            </div>
            <div className="feature-info pt-8 text-center">
              <h4 className="text-[#222e48] sora-font pb-2 text-xl font-semibold group-hover:text-white">
                Get ready for a career
              </h4>
              <p className="text-[#576070] text-sm group-hover:text-white">
                Engage in dynamic and interactive learning experiences. Our courses are designed...
              </p>
            </div>
          </div>
          <div className="feature-item hover:bg-[#066dca] group flex items-center justify-center flex-col bg-white shadow-xl rounded-xl py-12 px-5 transition-all duration-300">
            <div className="feature-icon bg-[#f3f9ff] rounded-[50%] w-[90px] h-[90px] p-5 flex justify-center items-center">
              <img src={featureImage03} alt="feature-icon" className="" />
            </div>
            <div className="feature-info pt-8 text-center">
              <h4 className="text-[#222e48] sora-font pb-2 text-xl font-semibold group-hover:text-white">
                Earn a Certificate
              </h4>
              <p className="text-[#576070] text-sm group-hover:text-white">
                Join a vibrant and supportive learning community. Connect with fellow learners... 
              </p>
            </div>
          </div>
        </div>

        <img src={element2} alt="shape-image" className="element2 shape2 absolute left-20 top-60 object-contain hidden md:block" />
        <img src={element3} alt="shape-image" className="element3 shape3 absolute right-96 bottom-10 z-2 object-contain hidden lg:block" />
        <img src={element5} alt="shape-image" className="element5 shape5 absolute right-30 top-70 w-[20px] h-[20px] hidden sm:flex" />
        <img src={element5} alt="shape-image" className="element5 shape6 absolute left-10 bottom-50 w-[25px] h-[25px] hidden sm:flex" />
        <img src={element6} alt="shape-image" className="element5 shape7 absolute right-50 top-20 hidden lg:flex" />
      </div>

      <div className="info bg-[#006dca]">
        <div className="px-[8%] lg:px-[12%] py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="info-section flex items-center gap-4 w-full">
              <div className="info-icons bg-white text-[#066dca] min-w-[50px] min-h-[50px] flex justify-center items-center text-2xl rounded-full">
                <i className="bi bi-camera-video"></i>
              </div>
              <div className="info-text">
                <h2 className="text-white font-semibold text-md sora-font">50,000 online courses</h2>
                <p className="text-white text-xs">Enjoy a variety of fresh topics</p>
              </div>
            </div>
            <div className="info-section flex items-center gap-4 w-full">
              <div className="info-icons bg-white text-[#066dca] min-w-[50px] min-h-[50px] flex justify-center items-center text-2xl rounded-full">
                <i className="bi bi-people"></i>
              </div>
              <div className="info-text">
                <h2 className="text-white font-semibold text-md sora-font">50,000 online courses</h2>
                <p className="text-white text-xs">Find the right instructor for you</p>
              </div>
            </div>
            <div className="info-section flex items-center gap-4 w-full">
              <div className="info-icons bg-white text-[#066dca] min-w-[50px] min-h-[50px] flex justify-center items-center text-2xl rounded-full">
                <i className="bi bi-clock"></i>
              </div>
              <div className="info-text">
                <h2 className="text-white font-semibold text-md sora-font">Life time access</h2>
                <p className="text-white text-xs">Learn on your schedule</p>
              </div>
            </div>
            <div className="info-section flex items-center gap-4 w-full">
              <div className="info-icons bg-white text-[#066dca] min-w-[50px] min-h-[50px] flex justify-center items-center text-2xl rounded-full">
                <i className="bi bi-award"></i>
              </div>
              <div className="info-text">
                <h2 className="text-white font-semibold text-md sora-font">Get Certificate</h2>
                <p className="text-white text-xs">When Courses Complete</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex lg:flex-row flex-col justify-between items-center gap-10 px-[2%] lg:px-[12%] sm:px-[8%] py-[50px] lg:py-[90px] relative">
        <div className="why-choose-us-image group w-full lg:w-1/2 h-[500px] overflow-hidden rounded-lg">
          <img src={whychooseusimg} alt="why-choose-us-image" className="w-full h-full group-hover:scale-110 object-cover transition-all duration-500" />
        </div>

        <div className="why-choose-us-content flex flex-col lg:w-1/2 w-full">
          <span className="text-[#076dcb] font-semibold sora-font pb-1"> 
            <i className="bi bi-book pe-2"></i>
            Why Choose Us
          </span>
          <h2 className="text-[#222e48] text-lg sm:text-2xl xl:text-3xl sora-font font-semibold">
            Over 16 Years in Distant learning for Skill Developement
          </h2>
          <p className="text-[#576070] pt-3 pb-5 text-sm sm:text-md">
            We are passionate about transforming lives through education. Founded with a vision to make learning accessible to all, we believe in the power of knowledge to...
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-3 pb-10">
            <div className="about-section flex items-center gap-5">
              <div className="about-sec-img min-h-[50px] min-w-[50px] p-4 rounded-full border-1 border-gray-100 shadow-lg flex items-center justify-center">
                <img src={chooseImg01} alt="choose1" />              
              </div>
              <div className="about-sec-content">
                <h2 className="text-[#13203b] font-semibold text-md mb-1 sora-font">Academic Excellence</h2>
                <p className="text-[#404a60] text-xs">Through our curated courses, interactive content</p>
              </div>
            </div>
            <div className="about-section flex items-center gap-5 sm:mt-3">
              <div className="about-sec-img min-h-[50px] min-w-[50px] p-4 rounded-full border-1 border-gray-100 shadow-lg flex items-center justify-center">
                <img src={chooseImg02} alt="choose1" />              
              </div>
              <div className="about-sec-content">
                <h2 className="text-[#13203b] font-semibold text-md mb-1 sora-font">Course Offerings</h2>
                <p className="text-[#404a60] text-xs">Personalized learning paths, we empower learners to...</p>
              </div>
            </div>
            <div className="about-section flex items-center gap-5 sm:mt-3">
              <div className="about-sec-img min-h-[50px] min-w-[50px] p-4 rounded-full border-1 border-gray-100 shadow-lg flex items-center justify-center">
                <img src={chooseImg03} alt="choose1" />              
              </div>
              <div className="about-sec-content">
                <h2 className="text-[#13203b] font-semibold text-md mb-1 sora-font">Innovative Learning</h2>
                <p className="text-[#404a60] text-xs">Immerse yourself in an Innovative learning</p>
              </div>
            </div>
            <div className="about-section flex items-center gap-5 sm:mt-3">
              <div className="about-sec-img min-h-[50px] min-w-[50px] p-4 rounded-full border-1 border-gray-100 shadow-lg flex items-center justify-center">
                <img src={chooseImg04} alt="choose1" />              
              </div>
              <div className="about-sec-content">
                <h2 className="text-[#13203b] font-semibold text-md mb-1 sora-font">Sustainability Initiative</h2>
                <p className="text-[#404a60] text-xs">Be part of a university that cares about the planet.</p>
              </div>
            </div>
          </div>

          <div className="border-t border-[#c1c4cc] border-dashed pt-5">
            <button className="btn custom-btn bg-[#076dcb] hover:bg-black text-white px-5 py-3 rounded-full w-fit text-sm cursor-pointer transition-colors duration-300" type="submit">
              Read More
              <i className="bi bi-arrow-up-right ps-2"></i>
            </button>
          </div>
        </div>

        <img src={element2} alt="shape-image" className="element2 shape2 absolute left-20 top-60 object-contain hidden md:block" />
        <img src={element5} alt="shape-image" className="element5 shape5 absolute right-30 top-70 w-[20px] h-[20px] hidden sm:flex" />
        <img src={element5} alt="shape-image" className="element5 shape6 absolute left-10 bottom-50 w-[25px] h-[25px] hidden sm:flex" />
        <img src={element6} alt="shape-image" className="element5 shape7 absolute right-50 top-20 hidden lg:flex" />
      </div>

      <div className="texti px-[2%] lg:px-[12%] sm:px-[8%] py-[50px] lg:py-[90px] flex flex-col gap-3 relative">
        <div className="feature-content z-2 flex flex-col text-center w-full lg:w-[60%] mx-auto xl:w-[50%]">
          <span className="text-[#076dcb] font-semibold sora-font pb-1">
            <i className="bi bi-book pe-2"></i>
            Testimonials from Happy Learners
          </span>
          <h2 className="text-[#222e48] text-2xl sm:text-3xl md:text-4xl md:leading-10 sora-font font-semibold">
            What Our Students Say
          </h2>
          <p className="text-[#576070] pt-3 pb-8 text-sm sm:text-md">
            Our student's success stories speak volumes. Here are just a few testimonials from our satisfied learners
          </p>
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={2}
          loop={true}
          navigation={{
            nextEl:".swiper-testi-next",
            prevEl:".swiper-testi-prev"
          }}
          breakpoints={{
            1199: {slidesPerView: 2},
            767: {slidesPerView: 1.5},
            0: {slidesPerView: 1},
          }}
          className="w-full"
        >
          {testimonials.map((testi, index) => (
            <SwiperSlide key={index}>
              <div className="bg-[#f3faff] rounded-xl p-5">
                <div className="texti-icons flex gap-3 text-[#ff9f29] mb-2">
                  { 
                    Array.from({length : 5} , (_ , i) => (
                      <i className={`bi ${i < Math.floor(testi.ratings) 
                        ? "bi-star-fill" : i < testi.ratings ? "bi-star-half" : "bi-star" }`} key={i}></i>
                    ))
                  }
                </div>
                <p className="text-[#222e48] text-md sm:text-lg xl:text-xl mb-4">
                  {testi.text}
                </p>

                <div className="testi-section border-t border-dashed border-[#ebecef] flex justify-between items-center">
                  <div className="testi-content mt-5 flex gap-5 items-center">
                    <div className="testi-author">
                      <img src={testi.img} alt={testi.author} />
                    </div>
                    <div className="testi-text">
                      <h2 className="text-[#222e48] font-semibold text-lg md:text-xl sora-font">
                        {testi.author}
                      </h2>
                      <p className="text-[#222e48] font-medium chakrapetch-font">
                        {testi.role}
                      </p>
                    </div>
                  </div>

                  <div className="quote-img">
                    <img src={quoteImg} className="opacity-25 mt-5" />
                  </div>

                </div>
              </div>
            </SwiperSlide>
          ))}

        </Swiper>

        <div className="flex swiper-btn flex-col items-center mt-6 justify-center">
          <div className="flex gap-3">
            <div className="swiper-testi-prev cursor-pointer">
              <i className="bi bi-arrow-left"></i>
            </div>
            <div className="swiper-testi-next cursor-pointer">
              <i className="bi bi-arrow-right"></i>
            </div>
          </div>
        </div>

        <img src={element1} alt="shape-image" className="element1 shape1 absolute left-30 top-30 object-contain hidden md:block" />
        <img src={element4} alt="shape-image" className="element3 shape4 absolute right-40 bottom-50 z-2 object-contain hidden sm:block" />
        <img src={element5} alt="shape-image" className="element5 shape5 absolute right-30 top-70 w-[20px] h-[20px] hidden sm:flex" />
        <img src={element5} alt="shape-image" className="element5 shape6 absolute left-10 bottom-50 w-[25px] h-[25px] hidden sm:flex" />
      </div>

    </>
  )
}
