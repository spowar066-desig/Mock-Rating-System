import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Sql = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5001/student")
      .then((v) => {
        setData(v.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container py-5">

      <h2 className="text-center mb-4 fw-bold text-light">
        SQL Students List
      </h2>

      <div className="table-responsive">
        <table className="table table-hover align-middle" style={{ border: "2px solid #343a40" }}>
          <thead className="table-dark text-center" style={{ border: "2px solid #343a40" }}>
            <tr>
              <th scope="col" style={{ border: "2px solid #343a40" }}>Sr.No</th>
              <th scope="col" style={{ border: "2px solid #343a40" }}>Name</th>
              <th scope="col" style={{ border: "2px solid #343a40" }}>SQL Rating</th>
              <th scope="col" style={{ border: "2px solid #343a40", width: "160px" }}>Action</th>
            </tr>
          </thead>

          <tbody className="text-center">
            {data?.length > 0 ? (
              data.map((a, index) => (
                <tr key={a.id} style={{ border: "2px solid #343a40" }}>
                  <td style={{ border: "2px solid #343a40" }}>{index + 1}</td>
                  <td className="fw-bold" style={{ border: "2px solid #343a40" }}>{a.name}</td>
                  <td style={{ border: "2px solid #343a40" }}>
                    <span className="badge bg-success fs-6">{a.sql || "N/A"}</span>
                  </td>
                  <td style={{ border: "2px solid #343a40" }}>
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
                <td colSpan="4" className="py-3 text-muted fw-bold" style={{ border: "2px solid #343a40" }}>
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

export default Sql;
