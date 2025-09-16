import axios from "axios";
import React, { useState } from "react";
type sudent = {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  created_at: string;
};
const api = axios.create({ baseURL: "http://localhost:3000" });
export default function StudentList() {
  const [students, setstudents] = useState<sudent[]>([]);
  return <div></div>;
}
