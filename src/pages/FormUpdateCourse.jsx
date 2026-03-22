import React, { useEffect, useReducer, useState } from "react";
import { useNavigate, NavLink, useParams } from "react-router";
import axios from "axios";

const defaultForm = {
  title: "",
  desc: "",
  name: "",
  position: "",
  workPlace: "",
  profileImg: "",
  cardHeroImg: "",
};

const action = (state, action) => {
  switch (action.type) {
    case "change_title": {
      return {
        ...state,
        title: action.value,
      };
    }
    case "change_desc": {
      return {
        ...state,
        desc: action.value,
      };
    }
    case "change_name": {
      return {
        ...state,
        name: action.value,
      };
    }
    case "change_position": {
      return {
        ...state,
        position: action.value,
      };
    }
    case "change_workPlace": {
      return {
        ...state,
        workPlace: action.value,
      };
    }
    case "change_profileImg": {
      return {
        ...state,
        profileImg: action.value,
      };
    }
    case "change_cardHeroImg": {
      return {
        ...state,
        cardHeroImg: action.value,
      };
    }
    case "change_all": {
      return {
        ...action.value,
      };
    }

    default: {
      return state;
    }
  }
};

const FormUpdateCourse = () => {
  const [data, setData] = useReducer(action, defaultForm);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const params = useParams();

  console.log("params :", params);

  const updateCourse = async (data) => {
    await axios
      .put(
        `https://699eaed378dda56d396af9c4.mockapi.io/api/videoBelajar/Course/${params.id}`,
        data,
      )
      .then(() => {
        alert("course berhasil diupdate");
        navigate("/");
      })
      .catch(() => {
        alert("Gagal membuat course");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    updateCourse(data);
  };

  useEffect(() => {
    axios
      .get(
        `https://699eaed378dda56d396af9c4.mockapi.io/api/videoBelajar/Course/${params.id}`,
      )
      .then((response) => {
        console.log("response", response.data);
        setData({
          type: "change_all",
          value: response.data,
        });
      });
  }, []);

  return (
    <div className="px-5 md:px-25 py-8">
      <NavLink to="/" className=" bg-orange-600 text-white p-3 rounded-md">
        <span>Kembali</span>
      </NavLink>
      <form
        className="mx-auto bg-white border border-gray-200 rounded-xl p-6 md:p-8 shadow-sm mt-10"
        action=""
        onSubmit={handleSubmit}
      >
        <h1 className="text-2xl font-bold mb-6">Update Course</h1>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="md:col-span-2">
            <label htmlFor="title" className="block font-semibold text-sm mb-1">
              Judul Course
            </label>
            <input
              type="text"
              name="title"
              id="title"
              className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#f64920] focus:border-transparent"
              placeholder="Full Stack Developer Course"
              value={data.title}
              onChange={(event) => {
                setData({
                  type: "change_title",
                  value: event.target.value,
                });
              }}
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="desc" className="block font-semibold text-sm mb-1">
              Deskripsi
            </label>
            <input
              type="text"
              name="desc"
              id="desc"
              className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#f64920] focus:border-transparent"
              placeholder="Membangun kemampuan untuk membuat website statis atau dinamis dari 0"
              value={data.desc}
              onChange={(event) => {
                setData({
                  type: "change_desc",
                  value: event.target.value,
                });
              }}
            />
          </div>

          <div>
            <label htmlFor="name" className="block font-semibold text-sm mb-1">
              Nama Pengajar
            </label>
            <input
              type="text"
              name="name"
              id="name"
              className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#f64920] focus:border-transparent"
              placeholder="Jhon Doe"
              value={data.name}
              onChange={(event) => {
                setData({
                  type: "change_name",
                  value: event.target.value,
                });
              }}
            />
          </div>

          <div>
            <label
              htmlFor="position"
              className="block font-semibold text-sm mb-1"
            >
              Posisi Kerja Sekarang
            </label>
            <input
              type="text"
              name="position"
              id="position"
              className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#f64920] focus:border-transparent"
              placeholder="Full Stack Developer"
              value={data.position}
              onChange={(event) => {
                setData({
                  type: "change_position",
                  value: event.target.value,
                });
              }}
            />
          </div>

          <div>
            <label
              htmlFor="workPlace"
              className="block font-semibold text-sm mb-1"
            >
              Tempat Kerja Sekarang
            </label>
            <input
              type="text"
              name="workPlace"
              id="workPlace"
              className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#f64920] focus:border-transparent"
              placeholder="Grab"
              value={data.workPlace}
              onChange={(event) => {
                setData({
                  type: "change_workPlace",
                  value: event.target.value,
                });
              }}
            />
          </div>

          <div>
            <label
              htmlFor="cardHeroImg"
              className="block font-semibold text-sm mb-1"
            >
              Gambar Course
            </label>
            <input
              type="text"
              name="cardHeroImg"
              id="cardHeroImg"
              className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#f64920] focus:border-transparent"
              placeholder="https://example.com/image.jpg"
              value={data.cardHeroImg}
              onChange={(event) => {
                setData({
                  type: "change_cardHeroImg",
                  value: event.target.value,
                });
              }}
            />
          </div>

          <div>
            <label
              htmlFor="profileImg"
              className="block font-semibold text-sm mb-1"
            >
              Foto Pengajar
            </label>
            <input
              type="text"
              name="profileImg"
              id="profileImg"
              className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#f64920] focus:border-transparent"
              placeholder="https://example.com/photo.jpg"
              value={data.profileImg}
              onChange={(event) => {
                setData({
                  type: "change_profileImg",
                  value: event.target.value,
                });
              }}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-[#f64920] text-white font-semibold py-2.5 rounded-md cursor-pointer hover:bg-[#d93d18] transition-colors"
        >
          {loading ? "loading ..." : "Update Data"}
        </button>
      </form>
    </div>
  );
};

export default FormUpdateCourse;
