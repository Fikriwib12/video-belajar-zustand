import axios from "axios";
import { createContext, useState, useEffect, useContext } from "react";

const context = createContext();

export const ContextProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  const getCourse = async () => {
    setLoading(true);
    await axios
      .get(
        "https://699eaed378dda56d396af9c4.mockapi.io/api/videoBelajar/Course",
      )
      .then((response) => {
        setCourses(response.data);
      })
      .catch(() => {
        console.error("error saat mengambil data");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getCourse();
  }, []);

  return (
    <context.Provider value={{ courses, loading, refresh: getCourse }}>
      {children}
    </context.Provider>
  );
};

export const useCourse = () => useContext(context);
