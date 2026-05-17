import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const StudentDetails = () => {
  const { id } = useParams();        // getting id from URL
  const [student, setStudent] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5001/student/${id}`)
      .then((v) => {
        setStudent(v.data);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!student) return <h2 className="text-center mt-5">Loading...</h2>;
   return (
  <div className="container mt-5 mb-5">
    <div className="col-lg-10 mx-auto">

      {/* Gradient Header */}
      <div
        className="text-white text-center py-4 mb-4 shadow"
        style={{
          background: "linear-gradient(90deg, #4e73df, #1cc88a)",
          borderRadius: "15px",
        }}
      >
        <h2 className="fw-bold">Student Profile</h2>
        <p className="mb-0">Detailed Information & Skills Report</p>
      </div>

      {/* Main Card */}
      <div
        className="card border-0 shadow-lg p-4"
        style={{ borderRadius: "15px", backgroundColor: "#f8f9fc" }}
      >
        {/* Profile Section */}
        <div className="text-center mb-4">
          <img
            src={student.profile}
            alt="Profile"
            className="shadow"
            style={{
              width: "170px",
              height: "170px",
              objectFit: "cover",
              borderRadius: "50%",
              border: "5px solid #fff",
            }}
          />
          <h3 className="mt-3 fw-bold text-dark">{student.name}</h3>
          <p className="text-muted">{student.email}</p>
          <span className="badge px-3 py-2" style={{ background: "#36b9cc", fontSize: "15px" }}>
            {student.qualification}
          </span>
        </div>

        {/* Personal Details */}
        <div className="card shadow-sm border-0 p-3 mb-3">
          <h4 className="text-primary fw-bold mb-3">
            <i className="bi bi-person-lines-fill me-2"></i>Personal Details
          </h4>

          <div className="row">
            <div className="col-md-6 mb-2"><strong>Gender:</strong> {student.gender}</div>
            <div className="col-md-6 mb-2"><strong>Contact:</strong> {student.contact}</div>
            <div className="col-md-12 mb-2"><strong>Address:</strong> {student.address}</div>
          </div>
        </div>

        {/* Education */}
        <div className="card shadow-sm border-0 p-3 mb-3">
          <h4 className="text-success fw-bold mb-3">
            <i className="bi bi-journal-bookmark-fill me-2"></i>Educational Details
          </h4>

          <div className="row">
            <div className="col-md-6 mb-2"><strong>Certification:</strong> {student.certification}</div>
            <div className="col-md-6 mb-2"><strong>Percentage:</strong> {student.percentage}</div>
            <div className="col-md-12 mb-2"><strong>Project:</strong> {student.project}</div>
            <div className="col-md-12 mb-2"><strong>Achievement:</strong> {student.achievement}</div>
          </div>
        </div>

        {/* Skills */}
        <div className="card shadow-sm border-0 p-3 mb-3">
          <h4 className="text-warning fw-bold mb-3">
            <i className="bi bi-wrench-adjustable-circle me-2"></i>Skills
          </h4>

          <div className="row">
            <div className="col-md-6 mb-2"><strong>Primary Skill:</strong> {student.skill}</div>
          
          </div>
        </div>

        {/* Technical Rating */}
        <div className="card shadow-sm border-0 p-3 mb-3">
          <h4 className="text-danger fw-bold mb-3">
            <i className="bi bi-bar-chart-line-fill me-2"></i>Technical Ratings
          </h4>

          <div className="row g-3">
            {/* Each Skill Box */}
            {[
              { label: "Java", value: student.java, color: "#4e73df" },
              { label: "Testing", value: student.testing, color: "#1cc88a" },
              { label: "WebTech", value: student.webtech, color: "#36b9cc" },
              { label: "React", value: student.react, color: "#f6c23e" },
              { label: "SQL", value: student.sql, color: "#858796" },
              { label: "Python", value: student.python, color: "#e74a3b" },
            ].map((skill, index) => (
              <div className="col-md-4" key={index}>
                <div
                  className="p-3 rounded shadow-sm text-white fw-bold"
                  style={{ background: skill.color }}
                >
                  {skill.label}: {skill.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center mt-4">
          <Link
            to="/dataHome"
            className="btn fw-bold px-5 py-2 bg-dark"
            style={{ background: "#4e73df", color: "white" }}
          >
            <i className="bi bi-arrow-left-circle me-2 "></i>Back
          </Link>
        </div>

      </div>
    </div>
  </div>
);


};

export default StudentDetails;
