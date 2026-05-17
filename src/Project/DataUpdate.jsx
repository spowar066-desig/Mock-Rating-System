import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const DataUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [value, setValue] = useState({
    name: "",
    email: "",
    contact: "",
    gender: "",
    address: "",
    profile: "",
    qualification: "",
    percentage: "",
    achievement: "",
    certification: "",
    project: "",
    webtech: "",
    java: "",
    react: "",
    sql: "",
    python: "",
    testing: "",
    skill: []
  });

  useEffect(() => {
    axios.get(`http://localhost:5001/student/${id}`)
      .then((v) => {
        setValue({ ...v.data, skill: v.data.skill || [] });
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5001/student/${id}`, value)
      .then(() => navigate("/dataHome"))
      .catch(err => console.log(err));
  };

  const handleSkillChange = (e) => {
    const skillValue = e.target.value;
    const checked = e.target.checked;

    if (checked) {
      setValue({ ...value, skill: [...value.skill, skillValue] });
    } else {
      setValue({ ...value, skill: value.skill.filter((s) => s !== skillValue) });
    }
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setValue({ ...value, profile: imageUrl });
  };

  return (
    <div className="container py-5">
      <div className="card shadow-lg mx-auto p-4 bg-light border border-dark" style={{ maxWidth: "700px", borderRadius: "20px" }}>
        <h3 className="text-center text-dark fw-bold mb-4">Update Student Details</h3>

        <form onSubmit={handleSubmit}>

          {/* Profile Image */}
          <div className="mb-3 text-center">
            <label className="form-label fw-semibold text-dark">Profile Image</label>
            <input type="file" className="form-control mb-2 border border-dark" accept="image/*" onChange={handleImage} />
            {value.profile && (
              <img
                src={value.profile}
                alt="profile preview"
                className="img-thumbnail shadow"
                style={{ width: "130px", height: "130px", objectFit: "cover", borderRadius: "10px" }}
              />
            )}
          </div>

          {/* Name, Email, Contact */}
          {["name", "email", "contact"].map((field) => (
            <div className="mb-3" key={field}>
              <label className="form-label fw-semibold text-dark text-capitalize">{field}</label>
              <input
                type={field === "email" ? "email" : "text"}
                className="form-control border border-dark"
                value={value[field]}
                onChange={(e) => setValue({ ...value, [field]: e.target.value })}
              />
            </div>
          ))}

          {/* Gender */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-dark">Gender</label>
            <div className="d-flex gap-3">
              {["Male", "Female", "Other"].map((g) => (
                <div className="form-check form-check-inline" key={g}>
                  <input
                    className="form-check-input border border-dark"
                    type="radio"
                    name="gender"
                    value={g}
                    checked={value.gender === g}
                    onChange={(e) => setValue({ ...value, gender: e.target.value })}
                  />
                  <label className="form-check-label text-dark">{g}</label>
                </div>
              ))}
            </div>
          </div>

          {/* Address */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-dark">Address</label>
            <input
              type="text"
              className="form-control border border-dark"
              value={value.address}
              onChange={(e) => setValue({ ...value, address: e.target.value })}
            />
          </div>

          {/* Qualification */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-dark">Qualification</label>
            <select
              className="form-select border border-dark"
              value={value.qualification}
              onChange={(e) => setValue({ ...value, qualification: e.target.value })}
            >
              <option value="">-- Select Qualification --</option>
              {["B.Tech", "BCA", "BBA", "B.Sc", "BE", "MCA"].map((q) => (
                <option key={q} value={q}>{q}</option>
              ))}
            </select>
          </div>

          {/* Academic Fields */}
          {["percentage", "achievement", "certification", "project"].map((field) => (
            <div className="mb-3" key={field}>
              <label className="form-label fw-semibold text-dark text-capitalize">{field}</label>
              <input
                type="text"
                className="form-control border border-dark"
                value={value[field]}
                onChange={(e) => setValue({ ...value, [field]: e.target.value })}
              />
            </div>
          ))}

          {/* Skills */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-dark">Skills</label>
            <div className="d-flex gap-3">
              {["HTML", "CSS", "JavaScript"].map((skill) => (
                <div className="form-check" key={skill}>
                  <input
                    className="form-check-input border border-dark"
                    type="checkbox"
                    value={skill}
                    checked={value.skill.includes(skill)}
                    onChange={handleSkillChange}
                  />
                  <label className="form-check-label text-dark">{skill}</label>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Ratings */}
          {["react", "webtech", "java", "python", "sql", "testing"].map((field) => (
            <div className="mb-3" key={field}>
              <label className="form-label fw-semibold text-dark text-capitalize">{field} Rating</label>
              <select
                className="form-select border border-light"
                value={value[field]}
                onChange={(e) => setValue({ ...value, [field]: e.target.value })}
              >
                <option value="">Select Rating</option>
                <option value="1⭐">1⭐</option>
                <option value="1">1</option>
                <option value="2⭐">2⭐</option>
                <option value="2">2</option>
                <option value="3">3</option>
              </select>
            </div>
          ))}

          {/* Buttons */}
          <div className="d-flex justify-content-between mt-4">
            <button type="submit" className="btn btn-success px-4 fw-bold">Update</button>
            <button type="button" className="btn btn-danger px-4 fw-bold" onClick={() => navigate("/dataHome")}>Back</button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default DataUpdate;
