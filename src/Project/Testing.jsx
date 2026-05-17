import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Testing = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5001/student")
      .then((v) => setData(v.data))
      .catch((err) => console.log(err));
  }, []);

  const borderStyle = { border: "3px solid #343a40" }; // Bold dark border

  return (
    <div className="container py-5">

      <h2 className="text-center mb-4 fw-bold text-light">
        Testing Students List
      </h2>

      <div className="table-responsive">
        <table className="table table-hover table-bordered align-middle shadow-sm" style={borderStyle}>
          <thead className="table-dark text-center" style={borderStyle}>
            <tr style={borderStyle}>
              <th scope="col" style={borderStyle}>Sr.No</th>
              <th scope="col" style={borderStyle}>Name</th>
              <th scope="col" style={borderStyle}>Testing Rating</th>
              <th scope="col" style={{ ...borderStyle, width: "160px" }}>Action</th>
            </tr>
          </thead>

          <tbody className="text-center">
            {data?.length > 0 ? (
              data.map((a, index) => (
                <tr key={a.id} style={borderStyle}>
                  <td style={borderStyle}>{index + 1}</td>
                  <td className="fw-bold" style={borderStyle}>{a.name}</td>
                  <td style={borderStyle}>
                    <span className="badge bg-warning text-dark fs-6">
                      {a.testing || "N/A"}
                    </span>
                  </td>
                  <td style={borderStyle}>
                    <Link
                      to={`/studentdetails/${a.id}`}
                      className="btn btn-primary btn-sm px-3 fw-semibold"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="py-3 text-muted fw-bold" style={borderStyle}>
                  No Records Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Testing;
