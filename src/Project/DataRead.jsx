import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const DataRead = () => {
  const { id } = useParams();
  const [data, setData] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:5001/student/${id}`)
      .then((v) => setData(v.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!data) return <h2 className="text-center mt-5">Loading...</h2>;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-lg border-primary rounded-4">
            <div className="card-header bg-primary text-white text-center py-3 rounded-top-4">
              <h2 className="mb-0">Student Details</h2>
            </div>

            <div className="card-body">
              {/* Profile */}
              {data.profile && (
                <div className="text-center mb-4">
                  <img
                    src={data.profile}
                    alt="Profile"
                    className="img-thumbnail shadow-sm"
                    style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <h4 className="mt-2 fw-bold">{data.name}</h4>
                  <p className="text-muted">{data.email}</p>
                  {data.qualification && (
                    <span className="badge bg-info text-dark">{data.qualification}</span>
                  )}
                </div>
              )}

              {/* Personal Info */}
              <h5 className="text-secondary fw-bold border-bottom pb-2 mb-3">Personal Info</h5>
              <div className="row mb-3">
                <div className="col-md-6"><strong>Gender:</strong> {data.gender}</div>
                <div className="col-md-6"><strong>Contact:</strong> {data.contact}</div>
                <div className="col-12"><strong>Address:</strong> {data.address}</div>
              </div>

              {/* Academic Info */}
              <h5 className="text-secondary fw-bold border-bottom pb-2 mb-3">Academic Info</h5>
              <div className="row mb-3">
                <div className="col-md-6"><strong>Percentage:</strong> {data.percentage}</div>
                <div className="col-md-6"><strong>Certification:</strong> {data.certification}</div>
                <div className="col-12"><strong>Project:</strong> {data.project}</div>
                <div className="col-12"><strong>Achievement:</strong> {data.achievement}</div>
              </div>

              {/* Skills */}
              <h5 className="text-secondary fw-bold border-bottom pb-2 mb-3">Skills & Technical Ratings</h5>

                 {data.skill && data.skill.length > 0 && (
                <div className="mt-3">
                  <strong>Primary Skills:</strong> {data.skill.join(', ')}
                </div>
              )}
            </div>
              <div className="row g-3">
                <div className="col-md-4"><span className="badge bg-warning text-dark w-100 py-2">Java: {data.java}</span></div>
                <div className="col-md-4"><span className="badge bg-success text-white w-100 py-2">React: {data.react}</span></div>
                <div className="col-md-4"><span className="badge bg-info text-dark w-100 py-2">SQL: {data.sql}</span></div>
                <div className="col-md-4"><span className="badge bg-danger text-white w-100 py-2">Python: {data.python}</span></div>
                <div className="col-md-4"><span className="badge bg-secondary text-white w-100 py-2">Testing: {data.testing}</span></div>
                <div className="col-md-4"><span className="badge bg-primary text-white w-100 py-2">WebTech: {data.webtech}</span></div>
              </div>

              {/* Primary Skills */}
           

            {/* Footer Buttons */}
            <div className="card-footer d-flex justify-content-between bg-light border-top py-3">
              <Link to={`/dataupdate/${id}`} className="btn btn-warning shadow-sm">Edit</Link>
              <Link to="/dataHome" className="btn btn-secondary shadow-sm">Back</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataRead;
