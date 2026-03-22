import axios from "axios";
import { create } from "zustand";

const API_URL =
  "https://699eaed378dda56d396af9c4.mockapi.io/api/videoBelajar/Course";

export const useCourseStore = create((set) => ({
  courses: [],
  loading: false,

  fetchCourses: async () => {
    set({ loading: true });
    await axios
      .get(API_URL)
      .then((response) => set({ courses: response.data }))
      .catch(() => console.error("error saat megambil data"))
      .finally(() => set({ loading: false }));
  },
}));
