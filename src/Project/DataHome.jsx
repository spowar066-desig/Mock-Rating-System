import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const DataHome = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5001/student")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      axios.delete(`http://localhost:5001/student/${id}`)
        .then(() => setData(data.filter((item) => item.id !== id)))
        .catch((err) => console.log(err));
    }
  };

  const handleLogout = (e) => {
    e.preventDefault();
    sessionStorage.setItem("isTrainer", false);
    navigate("/trainerLogin");
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 fw-bold text-dark">Student Details</h2>

      {/* Add + and Logout buttons */}
      <div className="d-flex justify-content-end mb-4 gap-2">
        <Link to="/datacreate" className="btn btn-success fw-bold px-4 shadow-sm">
          Add +
        </Link>
        
       <button onClick={handleLogout} 
        className="btn btn-danger btn-sm fw-bold px-3 shadow-sm">
          Logout
        </button>

      </div>

      {/* Table Card */}
      <div className="card shadow-lg border border-dark">
        <div className="table-responsive">
          <table className="table table-hover table-bordered align-middle text-center mb-0">
            <thead className="table-dark">
              <tr>
                <th scope="col">Student Name</th>
                <th scope="col">Profile</th>
                <th scope="col">Email</th>
                <th scope="col">Qualification</th>
                <th scope="col" style={{ width: "220px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((item) => (
                  <tr key={item.id} className="align-middle">
                    <td className="fw-semibold text-dark">{item.name}</td>
                    <td>
                      <img
                        src={item.profile}
                        alt="profile"
                        className="img-thumbnail shadow-sm"
                        style={{ width: "70px", height: "70px", objectFit: "cover", borderRadius: "8px" }}
                      />
                    </td>
                    <td className="text-dark">{item.email}</td>
                    <td className="text-dark">{item.qualification}</td>
                    <td>
                      <Link
                        to={`/dataread/${item.id}`}
                        className="btn btn-info btn-sm me-1 fw-semibold small"
                      >
                        Read
                      </Link>
                      <Link
                        to={`/dataupdate/${item.id}`}
                        className="btn btn-primary btn-sm me-1 fw-semibold small"
                      >
                        Update
                      </Link>
                      <button
                        className="btn btn-danger btn-sm fw-semibold small"
                        style={{ width: "100px" }}
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="py-4 fw-bold text-muted">
                    No Records Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataHome;
