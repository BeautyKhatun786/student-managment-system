import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import StudentForm from "../components/StudentForm.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import { getStudentById, updateStudent } from "../services/studentService.js";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await getStudentById(id);
        setStudent(res.data);
      } catch (err) {
        toast.error("Unable to load student.");
        navigate("/students");
      } finally {
        setFetching(false);
      }
    };
    fetchStudent();
  }, [id, navigate]);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await updateStudent(id, formData);
      toast.success("Student updated successfully.");
      navigate("/students");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Unable to update student.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Edit Student">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        {fetching ? (
          <div className="flex h-40 items-center justify-center">
            <LoadingSpinner label="Loading student..." />
          </div>
        ) : (
          <StudentForm
            initialData={student}
            onSubmit={handleSubmit}
            loading={loading}
            submitText="Update Student"
            onCancel={() => navigate("/students")}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default EditStudent;
