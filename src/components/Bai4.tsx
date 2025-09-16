import axios from "axios";
import React, { useEffect } from "react";

export default function Bai4() {
  const getStudentById = async (id: number): Promise<void> => {
    try {
      const response = await axios.get(`http://localhost:3000/student/${id}`);
      if (response.data) {
        console.log(" Thông tin sinh viên:", response.data);
      } else {
        console.log(" Không tìm thấy sinh viên");
      }
    } catch (error: any) {
      if (error.response && error.response.status === 404) {
        console.log("Không thể tìm thấy bản ghi");
      } else {
        console.error("Lỗi khác:", error.message);
      }
    }
  };

  useEffect(() => {
    getStudentById(1);
    getStudentById(999);
  }, []);

  return <div>Bài 4 - xem console log</div>;
}
