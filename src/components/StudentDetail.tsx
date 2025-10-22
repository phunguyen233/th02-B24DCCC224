import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  address: { city: string };
}

const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => setStudent(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!student) return <p>Đang tải...</p>;

  return (
    <div className="student-detail">
      <h2>Chi tiết sinh viên</h2>
      <p>Họ tên: {student.name}</p>
      <p>Email: {student.email}</p>
      <p>SĐT: {student.phone}</p>
      <p>Website: {student.website}</p>
      <p>Thành phố: {student.address.city}</p>
      <Link to="/students">← Quay lại danh sách</Link>
    </div>
  );
};

export default StudentDetail;
