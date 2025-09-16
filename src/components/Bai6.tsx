import axios from "axios";
import React from "react";
type Student = {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  created_at: string;
};
export default function Bai6() {
  const createStudent = async (): Promise<void> => {
    const newStudent: Student = {
      id: 6,
      student_name: "Nguyen Van F",
      email: "f.nguyen@example.com",
      address: "Hà Nội",
      phone: "0956789012",
      status: true,
      created_at: new Date().toISOString(),
    };
    try {
      const response = await axios.post<Student>(
        "http://localhost:3000/student",
        newStudent
      );
      console.log("ket qua sinh vien", response.data);
    } catch (error: any) {
      console.error(" Lỗi khi thêm sinh viên:", error.message);
    }
  };
  createStudent();
  return <div>bai 6</div>;
}
