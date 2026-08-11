import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import StudentForm from "../components/StudentForm.jsx";
import { createStudent } from "../services/studentService.js";

const AddStudent = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await createStudent(formData);
      toast.success("Student added successfully.");
      navigate("/students");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Unable to add student.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Add Student">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <StudentForm
          onSubmit={handleSubmit}
          loading={loading}
          submitText="Save Student"
          onCancel={() => navigate("/students")}
        />
      </div>
    </DashboardLayout>
  );
};

export default AddStudent;
