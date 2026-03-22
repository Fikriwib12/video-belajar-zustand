import { useState } from "react";
import Card from "../components/Card";
import axios from "axios";
import { NavLink } from "react-router";
import { useCourse } from "../contexts/contexts.jsx";

const Course = () => {
  const { courses, loading, refresh } = useCourse();
  const [deleting, setDeleting] = useState(false);

  const deleteCourse = async (id) => {
    setDeleting(true);
    await axios
      .delete(
        `https://699eaed378dda56d396af9c4.mockapi.io/api/videoBelajar/Course/${id}`,
      )
      .then(() => {
        refresh();
      })
      .finally(() => {
        setDeleting(false);
      });
  };

  return (
    <section id="course" className="mx-auto md:px-25 ">
      <div className="flex justify-center mb-6">
        <NavLink
          to="/form-course"
          className="bg-[#f64920] text-white font-semibold px-6 py-2.5 rounded-md hover:bg-[#d93d18] transition-colors"
        >
          Tambah Course
        </NavLink>
      </div>

      <div className=" px-5">
        <h2 className="md:text-4xl text-2xl mb-2 font-[Poppins] font-bold">
          Koleksi Video Pembelajaran Unggulan
        </h2>
        <p className="text-[#333333ad] font-medium text-base font-[DM_Sans] mb-8 ">
          Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
        </p>
      </div>

      <div className="tabs-container overflow-hidden pl-5  ">
        <div className="tabs flex md:gap-9 gap-5 mb-3 flex-row overflow-hidden w-125 md:w-full  ">
          <a href="#" className="text-[#f64920] font-bold w">
            Semua Kelas
          </a>
          <a href="#" className="text-[#333333ad] font-bold">
            Pemasaran
          </a>
          <a href="#" className="text-[#333333ad] font-bold">
            Desain
          </a>
          <a href="#" className="text-[#333333ad] font-bold">
            Pengembangan Diri
          </a>
          <a href="#" className="text-[#333333ad] font-bold">
            Bisnis
          </a>
        </div>

        <div
          id="divider-tabs"
          className="w-14 h-1 bg-[#f64920] rounded-lg"
        ></div>
      </div>

      <div className="card-container flex flex-col md:grid md:grid-cols-3 gap-6 mt-8 px-5">
        {loading || deleting ? (
          <h2 className="text-2xl font-bold text-center col-span-3">
            Loading ...
          </h2>
        ) : (
          courses.map((course) => (
            <Card
              key={course.id}
              {...course}
              handleDelete={() => {
                deleteCourse(course.id);
              }}
            />
          ))
        )}
      </div>
    </section>
  );
};

export default Course;
