import React, { useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link } from "react-router-dom"
import { faHome } from "@fortawesome/free-regular-svg-icons"

import element1 from "../assets/element-01.png"
import element2 from "../assets/element-02.png"
import element3 from "../assets/element-03.png"
import element4 from "../assets/element-04.png"
import element5 from "../assets/element-05.png"
import element6 from "../assets/element-06.png"

import CoursesData from "../CoursesData.json"

export default function Courses() {
  const categories = ["All", ...Object.keys(CoursesData.Courses)];
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  const getCourses = () => {
    let selectedCourses = [];

    if (activeCategory === "All") {
      selectedCourses =  Object.keys(CoursesData.Courses).flatMap((cat) => {
        if (cat === "Marketing") return CoursesData.Courses[cat].slice(0, 2);
        return CoursesData.Courses[cat].slice(0, 1);
      });
    } else {
      selectedCourses = CoursesData.Courses[activeCategory] || [];
    }

    switch (sortBy) {
      case "Oldest":
        return [...selectedCourses].reverse();
      case "PriceLowHigh":
        return [...selectedCourses].sort((a, b) => a.price - b.price);
      case "PriceHighLow":
        return [...selectedCourses].sort((a, b) => b.price - a.price);
      default:
        return selectedCourses;
    }
  };

  const courses = getCourses();

  const totalCourses = Object.values(CoursesData.Courses).flat().length;

  return (
    <>
      <div className="section-banner bg-[#f3f9ff] h-[400px] py-[50px] lg:py-[90px] flex flex-col justify-center items-center relative">
        <h1 className="chakrapetch-font font-bold text-5xl lg:text-6xl mb-5 text-[#222e48]">
          Courses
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
            <Link to="/Courses">
              <span className="text-sm xl:text-md text-[#f37739]">
                Courses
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

      <div className="px-[2%] lg:px-[12%] sm:px-[8%] py-[50px] lg:py-[90px] relative">

        <div className="flex justify-between items-center flex-wrap gap-3 mb-6 cursor-pointer">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-[#066dca]">{courses.length}</span> of {""} <span className="font-semibold text-[#f37739]">{totalCourses}</span> Results
          </p>
          <div className="cursor-pointer">
            <label className="mr-2 text-gray-600">Sort By:</label>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 appearance-none outline-none bg-[#f3f9ff] rounded-full text-sm cursor-pointer border border-[#ebecef] shadow-lg"  
            >
              <option value="Newest">Newest</option>
              <option value="Oldest">Oldest</option>
              <option value="PriceLowHigh">Price: Low to High</option>
              <option value="PriceHighLow">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 my-8 bg-white p-5 rounded-xl shadow-xl">
          {categories.map((category) => {
            return (
              <button key={category} onClick={() => setActiveCategory(category)} className={`px-4 py-3 shadow-md rounded-full text-sm cursor-pointer font-medium transition ${activeCategory === category ? "bg-blue-500 text-white shadow-md" : "bg-[#f3f9ff] text-[#404a60]"}`}>
                {category}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {courses.length > 0 ? (
            courses.map((course) => (
              <div key={course.title} className="course-item bg-white border border-[#ebecef] p-3 rounded-xl group hover:shadow-lg transition z-2 relative">
                <div className="course-image h-[230px] rounded-xl overflow-hidden relative bg-gray-200">
                  <div className="absolute inset-0 animate-pulse bg-gray-300"></div>
                  <img
                    src={course.CourseImage}
                    alt={course.title}
                    loading="lazy"
                    className="relative z-10 group-hover:scale-110 transition-all duration-500 h-full w-full object-cover"
                    onLoad={(e) => {
                      e.target.previousSibling.style.display = "none"
                    }}
                  />
                </div>

                <div className="course-content p-3">
                  <h4 className="my-3 sora-font font-bold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                    {course.title}
                  </h4>

                  <div className="flex justify-between items-center gap-2 mb-2">
                    <div className="text-[#222e48] font-medium">
                      <i className="bi bi-camera-video pe-2 text-lg"></i>
                      <span>{course.lessons} Lessons</span>
                    </div>
                    <div className="text-[#222e48] font-medium">
                      <i className="bi bi-bar-chart pe-2 text-lg"></i>
                      <span>{course.level}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center gap-2 mb-4">
                    <div className="text-[#222e48] font-medium">
                      <i className="bi bi-star-fill text-yellow-400 pe-2"></i>
                      <span>
                        {course.rating}{""}
                        <span className="text-[#798090] text-sm">
                          ({course.reviews})
                        </span>
                      </span>
                    </div>
                    <div className="text-[#222e48] font-medium flex items-center">
                      <img
                        src={course.InstructorImage}
                        alt={course.instructor}
                        loading="lazy"
                        className="rounded-[50%] h-[45px] w-[45px] object-cover pe-1"
                      />
                      <span>{course.instructor}</span>
                    </div>
                  </div>

                  <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5 flex items-center justify-between gap-8">
                    <h4 className="text-[#f37739] text-2xl font-semibold">${course.price}</h4>
                    <button className="btn font-medium text-[#076dcb] hover:text-black rounded-full w-fit text-sm cursor-pointer transition-colors duration-300" type="button">
                      {course.enrollLink}
                      <i className="bi bi-arrow-up-right ps-2"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-600">
              No course available
            </p>
          )}
        </div>

        <img src={element1} alt="shape-image" className="element1 hero-shape1 absolute left-30 top-30 object-contain hidden lg:block" />
        <img src={element2} alt="shape-image" className="element2 hero-shape2 absolute left-20 top-60 object-contain hidden lg:block" />
        <img src={element3} alt="shape-image" className="element3 hero-shape3 absolute right-96 bottom-10 z-2 object-contain hidden lg:block" />
        <img src={element4} alt="shape-image" className="element3 hero-shape4 absolute right-40 bottom-50 z-2 object-contain hidden lg:block" />
        <img src={element5} alt="shape-image" className="element5 hero-shape5 absolute right-30 top-70 w-[25px] h-[25px] hidden sm:flex" />
        <img src={element5} alt="shape-image" className="element5 hero-shape6 absolute left-10 bottom-50 w-[25px] h-[25px] hidden sm:flex" />
      </div>

    </>
  )
}
