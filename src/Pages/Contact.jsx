import React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link } from "react-router-dom"
import { faHome } from "@fortawesome/free-regular-svg-icons"

import element1 from "../assets/element-01.png"
import element2 from "../assets/element-02.png"
import element3 from "../assets/element-03.png"
import element4 from "../assets/element-04.png"
import element5 from "../assets/element-05.png"
import element6 from "../assets/element-06.png"

import student1 from "../assets/student-img-01.png"
import student2 from "../assets/student-img-02.png"
import student3 from "../assets/student-img-03.png"
import student4 from "../assets/student-img-04.png"
import student5 from "../assets/student-img-05.png"
import student6 from "../assets/student-img-06.png"

export default function Contact() {
  return (
    <>
      <div className="section-banner bg-[#f3f9ff] h-[400px] py-[50px] lg:py-[90px] flex flex-col justify-center items-center relative">
        <h1 className="chakrapetch-font font-bold text-5xl lg:text-6xl mb-5 text-[#222e48]">
          Contact
        </h1>
        <ul className="flex items-center gap-2">
          <li className="cursor-pointer">
            <Link to="/">
              <FontAwesomeIcon icon={faHome} className="pr-1" />
              <span className="text-sm xl:text-md text-[#404a60]">
                Home
              </span>
            </Link>
          </li>
          /
          <li className="cursor-pointer">
            <Link to="/Contant">
              <span className="text-sm xl:text-md text-[#f37739]">
                Contact
              </span>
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

      <div className="flex justify-center items-center flex-col gap-10 px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] lg:py-[120px] relative">
        <div className="contact-content z-2 flex flex-col text-center w-full lg:w-[60%] xl:w-[50%]">
          <span className="text-[#076dcb] font-semibold sora-font pb-1">
            <i className="bi bi-book pe-2"></i>
            Get In Touch
          </span>
          <h2 className="text-[#222e48] text-2xl sm:text-3xl md:text-4xl leading-10 sora-font font-semibold">
            Let us help you
          </h2>
          <p className="text-[#576070] pt-3 pb-8 text-sm sm:text-md">
            Our platform is built on the principles of innovation, quality, and inclusivity, aiming to provide a seamless learning
          </p>
        </div>

        <div className="contact-wrapper grid grid-cols-1 lg:grid-cols-3 gap-5 w-full">
          <div className="contact-item w-full flex items-start gap-5 px-5 py-10 group bg-[#f3f9ff] border border-[#ebecef] rounded-xl hover:bg-[#066dca] transition-colors duration-300">
            <div className="contact-icon min-w-[50px] min-h-[50px] bg-white rounded-full flex justify-center items-center text-xl shadow">
              <i className="bi bi-geo-alt"></i>
            </div>
            <div className="contact-info">
              <h4 className="sora-font group-hover:text-white transition-colors duration-300 font-semibold text-xl pb-2 text-[#222e48]">
                Main Office
              </h4>
              <p className="text-sm text-[#404a60] group-hover:text-white transition-colors duration-300 pb-3">
                2972 Westheimer Rd. Santa Ana, Illinois 85486
              </p>
              <button className="btn group-hover:text-white underline font-medium text-[#076dcb] hover:text-black rounded-full w-fit text-sm cursor-pointer transition-colors duration-300" type="submit">
                Find Location
                <i className="bi bi-arrow-up-right ps-2"></i>
              </button>
            </div>
          </div>

          <div className="contact-item w-full flex items-start gap-5 px-5 py-10 group bg-[#f3f9ff] border border-[#ebecef] rounded-xl hover:bg-[#066dca] transition-colors duration-300">
            <div className="contact-icon min-w-[50px] min-h-[50px] bg-white rounded-full flex justify-center items-center text-xl shadow">
              <i className="bi bi-envelope"></i>
            </div>
            <div className="contact-info">
              <h4 className="sora-font group-hover:text-white transition-colors duration-300 font-semibold text-xl pb-2 text-[#222e48]">
                Email Address
              </h4>
              <p className="text-sm text-[#404a60] group-hover:text-white transition-colors duration-300">
                infoexample@gmail.com
              </p>
              <p className="text-sm text-[#404a60] group-hover:text-white transition-colors duration-300 pb-3">
                example@gmail.com
              </p>
              <button className="btn group-hover:text-white underline font-medium text-[#076dcb] hover:text-black rounded-full w-fit text-sm cursor-pointer transition-colors duration-300" type="submit">
                Get In Touch
                <i className="bi bi-arrow-up-right ps-2"></i>
              </button>
            </div>
          </div>

          <div className="contact-item w-full flex items-start gap-5 px-5 py-10 group bg-[#f3f9ff] border border-[#ebecef] rounded-xl hover:bg-[#066dca] transition-colors duration-300">
            <div className="contact-icon min-w-[50px] min-h-[50px] bg-white rounded-full flex justify-center items-center text-xl shadow">
              <i className="bi bi-telephone"></i>
            </div>
            <div className="contact-info">
              <h4 className="sora-font group-hover:text-white transition-colors duration-300 font-semibold text-xl pb-2 text-[#222e48]">
                Phone Number
              </h4>
              <p className="text-sm text-[#404a60] group-hover:text-white transition-colors duration-300">
                (505) 555-0125
              </p>
              <p className="text-sm text-[#404a60] group-hover:text-white transition-colors duration-300 pb-3">
                (406) 555-0120
              </p>
              <button className="btn group-hover:text-white underline font-medium text-[#076dcb] hover:text-black rounded-full w-fit text-sm cursor-pointer transition-colors duration-300" type="submit">
                Contact Us Today!
                <i className="bi bi-arrow-up-right ps-2"></i>
              </button>
            </div>
          </div>
        </div>

        <img src={element1} alt="shape-image" className="element1 shape1 absolute left-30 top-30 object-contain hidden md:block" />
        <img src={element2} alt="shape-image" className="element2 shape2 absolute left-20 top-60 object-contain hidden md:block" />
        <img src={element5} alt="shape-image" className="element5 shape5 absolute right-30 top-70 w-[20px] h-[20px] hidden sm:flex" />
        <img src={element5} alt="shape-image" className="element5 shape6 absolute left-10 bottom-50 w-[25px] h-[25px] hidden sm:flex" />
      </div>

      <div className="contact flex lg:flex-row flex-col justify-between items-center gap-10 px-[2%] lg:px-[12%] sm:px-[8%] py-[50px] lg:py-[90px] relative">
        <div className="contact-content flex flex-col lg:w-1/2 w-full">
          <span className="text-[#076dca] font-semibold sora-font pb-1">
            <i className="bi bi-book pe-2"></i>
            Contact Us
          </span>
          <h2 className="text-[#222e48] text-3xl md:leading-10 sora-font font-semibold">
            Have questions? don't hesitate to contact us
          </h2>
          <p className="text-[#576070] pt-3 pb-8 text-sm sm:text-md">
            We are passionate about transforming lives through education. Founded with a vision to make learning accessible to all, we believe in the power of knowledge to unlock opportunities and shape the future...
          </p>
          <div className="user-info flex gap-8">
            <div className="flex user-image">
              <img src={student1} alt="student-image" className="rounded-full w-10 h-10 hover:scale-110 transition-all duration-300" />
              <img src={student2} alt="student-image" className="rounded-full w-10 h-10 hover:scale-110 transition-all duration-300" />
              <img src={student3} alt="student-image" className="rounded-full w-10 h-10 hover:scale-110 transition-all duration-300" />
              <img src={student4} alt="student-image" className="rounded-full w-10 h-10 hover:scale-110 transition-all duration-300" />
              <img src={student5} alt="student-image" className="rounded-full w-10 h-10 hover:scale-110 transition-all duration-300" />
              <img src={student6} alt="student-image" className="rounded-full w-10 h-10 hover:scale-110 transition-all duration-300" />
            </div>
            <div>
              <div className="star">
                <i className="bi bi-star-fill text-yellow-500 px-0.5 text-lg"></i>
                <i className="bi bi-star-fill text-yellow-500 px-0.5 text-lg"></i>
                <i className="bi bi-star-fill text-yellow-500 px-0.5 text-lg"></i>
                <i className="bi bi-star-fill text-yellow-500 px-0.5 text-lg"></i>
                <i className="bi bi-star-half text-yellow-500 px-0.5 text-lg"></i>
              </div>
              <p className="font-medium">2.5k+ reviews (4.95 of 5)</p>
            </div>
          </div>
        </div>

        <div className="contact-form z-10 lg:w-1/2 w-full bg-white p-3 rounded-2xl">
          <form method="post" className="w-full bg-[#f3f9ff] border border-[#ebecef] p-5 sm:p-10 rounded-2xl">
            <h4 className="sora-font text-2xl font-semibold border-b-2 border-[#ebecef] border-dashed pb-5">
              Get In Touch
            </h4>
            <div className="mt-6 flex flex-col">
              <label className="text-[#404a60] font-normal pb-1 text-sm lg:text-lg">Name</label>
              <input type="text" placeholder="Enter Your Name..." className="h-[45px] border border-[#ebecef] bg-white ps-4 rounded-lg outline-none" required />
            </div>
            <div className="mt-6 flex flex-col">
              <label className="text-[#404a60] font-normal pb-1 text-sm lg:text-lg">Email</label>
              <input type="text" placeholder="Enter Your Email..." className="h-[45px] border border-[#ebecef] bg-white ps-4 rounded-lg outline-none" required />
            </div>
            <div className="mt-6 flex flex-col">
              <label className="text-[#404a60] font-normal pb-1 text-sm lg:text-lg">Phone</label>
              <input type="text" placeholder="Enter Your Number..." className="h-[45px] border border-[#ebecef] bg-white ps-4 rounded-lg outline-none" required />
            </div>
            <div className="mt-6 flex flex-col">
              <label className="text-[#404a60] font-normal pb-1 text-sm lg:text-lg">Message</label>
              <textarea placeholder="Enter Your Message..." className="h-[110px] border border-[#ebecef] bg-white p-4 rounded-lg outline-none" required ></textarea>
            </div>
            <button className="btn custom-btn bg-[#076dcb] hover:bg-black text-white px-5 py-3 mt-5 rounded-full w-fit text-sm cursor-pointer transition-colors duration-300" type="submit">
              Send Message
              <i className="bi bi-arrow-up-right ps-2"></i>
            </button>
          </form>
        </div>

        <img src={element1} alt="shape-image" className="element1 hero-shape1 absolute left-30 top-30 object-contain hidden md:block" />
        <img src={element2} alt="shape-image" className="element2 hero-shape2 absolute left-20 top-60 object-contain hidden md:block" />
        <img src={element3} alt="shape-image" className="element3 hero-shape3 absolute right-96 bottom-10 z-2 object-contain hidden lg:block" />
        <img src={element4} alt="shape-image" className="element4 hero-shape4 absolute right-40 bottom-50 z-2 object-contain hidden lg:block" />
        <img src={element5} alt="shape-image" className="element5 hero-shape5 absolute right-30 top-70 w-[20px] h-[20px] hidden sm:flex" />
        <img src={element5} alt="shape-image" className="element5 hero-shape6 absolute left-10 bottom-50 w-[25px] h-[25px] hidden sm:flex" />
        <img src={element6} alt="shape-image" className="element5 hero-shape7 absolute right-50 top-20 hidden lg:flex" />
      </div>
    </>
  )
}
