import axios from "axios";
import React, { useEffect } from "react";
interface Student {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  created_at: string;
}
export default function Bai5() {
  const getStudentById = async (id: number): Promise<void> => {
    try {
      const response = await axios.get(`http://localhost:3000/student/${id}`);
      if (response.data) {
        console.log("Thông tin sinh viên:", response.data);
      } else {
        console.log("Không tìm thấy bản ghi");
      }
    } catch (error: any) {
      if (error.response && error.response.status === 404) {
        console.log("Không tìm thấy bản ghi");
      }
    }
  };

  useEffect(() => {
    getStudentById(1);
    getStudentById(999);
  }, []);
  return <div>bai 5</div>;
}
