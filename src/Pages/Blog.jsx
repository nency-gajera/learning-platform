import React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link } from "react-router-dom"
import { faEye, faHome, faMessage, faUserCircle } from "@fortawesome/free-regular-svg-icons"

import element1 from "../assets/element-01.png"
import element2 from "../assets/element-02.png"
import element3 from "../assets/element-03.png"
import element4 from "../assets/element-04.png"
import element5 from "../assets/element-05.png"
import element6 from "../assets/element-06.png"

import blog1 from "../assets/blog-image-01.jpg";
import blog2 from "../assets/blog-image-02.jpg";
import blog3 from "../assets/blog-image-03.jpg";
import blog4 from "../assets/blog-image-04.jpg";
import blog5 from "../assets/blog-image-05.jpg";
import blog6 from "../assets/blog-image-06.jpg";
import blog7 from "../assets/blog-image-07.jpg";
import blog8 from "../assets/blog-image-08.jpg";
import blog9 from "../assets/blog-image-09.jpg";

export default function Blog() {
  return (
    <>
      <div className="section-banner bg-[#f3f9ff] h-[400px] py-[50px] lg:py-[90px] flex flex-col justify-center items-center relative">
        <h1 className="chakrapetch-font font-bold text-5xl lg:text-6xl mb-5 text-[#222e48]">
          Blogs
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
            <Link to="/Blog">
              <span className="text-sm xl:text-md text-[#f37739]">
                Blogs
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

      <div className="px-[2%] lg:px-[12%] sm:px-[8%] py-[50px] lg:py-[90px] relative gap-10 flex flex-col">
        <div className="blog-wrapper grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5 xl:gap-8 z-2">

          <div className="blog-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="blog-image w-full rounded-xl group overflow-hidden">
              <img src={blog1} alt="articles-image" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" />
            </div>
            <div className="articles-content py-5">
              <h4 className="my-3 sora-font font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                Navigating the Job Market: Advice for Graduates
              </h4>
              <div className="flex flex-wrap gap-3 pb-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>By Admin</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faEye} className="pe-1" />
                  <span>1.6K</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>26</span>
                </div>
              </div>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  <button className="btn custom-btn text-[#076dcb] font-medium rounded-full w-fit text-sm cursor-pointer" type="button">
                    Read More
                    <i className="bi bi-arrow-up-right ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="blog-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="blog-image w-full rounded-xl group overflow-hidden">
              <img src={blog2} alt="articles-image" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" />
            </div>
            <div className="articles-content py-5">
              <h4 className="my-3 sora-font font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                The Importance of Diversity in Higher Education
              </h4>
              <div className="flex flex-wrap gap-3 pb-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>By Admin</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faEye} className="pe-1" />
                  <span>1.6K</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>26</span>
                </div>
              </div>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  <button className="btn custom-btn text-[#076dcb] font-medium rounded-full w-fit text-sm cursor-pointer" type="button">
                    Read More
                    <i className="bi bi-arrow-up-right ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="blog-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="blog-image w-full rounded-xl group overflow-hidden">
              <img src={blog3} alt="articles-image" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" />
            </div>
            <div className="articles-content py-5">
              <h4 className="my-3 sora-font font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                10 Tips for Successful Online Learning
              </h4>
              <div className="flex flex-wrap gap-3 pb-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>By Admin</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faEye} className="pe-1" />
                  <span>1.6K</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>26</span>
                </div>
              </div>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  <button className="btn custom-btn text-[#076dcb] font-medium rounded-full w-fit text-sm cursor-pointer" type="button">
                    Read More
                    <i className="bi bi-arrow-up-right ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="blog-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="blog-image w-full rounded-xl group overflow-hidden">
              <img src={blog4} alt="articles-image" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" />
            </div>
            <div className="articles-content py-5">
              <h4 className="my-3 sora-font font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                How to Stay Motivated While Stuyding from Home
              </h4>
              <div className="flex flex-wrap gap-3 pb-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>By Admin</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faEye} className="pe-1" />
                  <span>1.6K</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>26</span>
                </div>
              </div>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  <button className="btn custom-btn text-[#076dcb] font-medium rounded-full w-fit text-sm cursor-pointer" type="button">
                    Read More
                    <i className="bi bi-arrow-up-right ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="blog-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="blog-image w-full rounded-xl group overflow-hidden">
              <img src={blog5} alt="articles-image" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" />
            </div>
            <div className="articles-content py-5">
              <h4 className="my-3 sora-font font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                Mastering Python: Beginner to Advanced Tips
              </h4>
              <div className="flex flex-wrap gap-3 pb-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>By Admin</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faEye} className="pe-1" />
                  <span>1.6K</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>26</span>
                </div>
              </div>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  <button className="btn custom-btn text-[#076dcb] font-medium rounded-full w-fit text-sm cursor-pointer" type="button">
                    Read More
                    <i className="bi bi-arrow-up-right ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="blog-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="blog-image w-full rounded-xl group overflow-hidden">
              <img src={blog6} alt="articles-image" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" />
            </div>
            <div className="articles-content py-5">
              <h4 className="my-3 sora-font font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                Balancing Work and Study: Strategies for Success
              </h4>
              <div className="flex flex-wrap gap-3 pb-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>By Admin</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faEye} className="pe-1" />
                  <span>1.6K</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>26</span>
                </div>
              </div>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  <button className="btn custom-btn text-[#076dcb] font-medium rounded-full w-fit text-sm cursor-pointer" type="button">
                    Read More
                    <i className="bi bi-arrow-up-right ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="blog-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="blog-image w-full rounded-xl group overflow-hidden">
              <img src={blog7} alt="articles-image" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" />
            </div>
            <div className="articles-content py-5">
              <h4 className="my-3 sora-font font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                The Importance of Lifelong Learning in Today's World
              </h4>
              <div className="flex flex-wrap gap-3 pb-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>By Admin</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faEye} className="pe-1" />
                  <span>1.6K</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>26</span>
                </div>
              </div>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  <button className="btn custom-btn text-[#076dcb] font-medium rounded-full w-fit text-sm cursor-pointer" type="button">
                    Read More
                    <i className="bi bi-arrow-up-right ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="blog-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="blog-image w-full rounded-xl group overflow-hidden">
              <img src={blog8} alt="articles-image" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" />
            </div>
            <div className="articles-content py-5">
              <h4 className="my-3 sora-font font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                Effective Time Management for Students
              </h4>
              <div className="flex flex-wrap gap-3 pb-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>By Admin</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faEye} className="pe-1" />
                  <span>1.6K</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>26</span>
                </div>
              </div>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  <button className="btn custom-btn text-[#076dcb] font-medium rounded-full w-fit text-sm cursor-pointer" type="button">
                    Read More
                    <i className="bi bi-arrow-up-right ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="blog-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="blog-image w-full rounded-xl group overflow-hidden">
              <img src={blog9} alt="articles-image" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" />
            </div>
            <div className="articles-content py-5">
              <h4 className="my-3 sora-font font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                The Benefits of Learning a New Language Online
              </h4>
              <div className="flex flex-wrap gap-3 pb-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>By Admin</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faEye} className="pe-1" />
                  <span>1.6K</span>
                </div>

                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>26</span>
                </div>
              </div>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  <button className="btn custom-btn text-[#076dcb] font-medium rounded-full w-fit text-sm cursor-pointer" type="button">
                    Read More
                    <i className="bi bi-arrow-up-right ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <img src={element1} alt="shape-image" className="element1 hero-shape1 absolute left-30 top-30 object-contain hidden md:block" />
        <img src={element2} alt="shape-image" className="element2 hero-shape2 absolute left-20 top-60 object-contain hidden md:block" />
        <img src={element3} alt="shape-image" className="element3 hero-shape3 absolute right-96 bottom-10 z-1 object-contain hidden md:block" />
        <img src={element4} alt="shape-image" className="element3 hero-shape4 absolute right-40 bottom-50 z-0 object-contain hidden md:block" />
        <img src={element5} alt="shape-image" className="element5 hero-shape5 absolute right-30 top-70 w-[20px] h-[20px] hidden sm:flex" />
        <img src={element5} alt="shape-image" className="element5 hero-shape6 absolute left-10 bottom-50 w-[25px] h-[25px] hidden sm:flex" />
        <img src={element6} alt="shape-image" className="element5 hero-shape6 absolute right-50 top-20 hidden lg:flex z-2" />
      </div>
    </>
  )
}
