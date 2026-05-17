import axios from "axios";
import React, { useEffect, useState } from "react";

const Home = () => {
  const [students, setStudents] = useState([]);

  const convertRating = (value) => {
    if (!value) return 0;
    const num = parseInt(value);
    return isNaN(num) ? 0 : num;
  };

  const generateFeedback = (stu) => {
    const feedbacks = [
      "Excellent performance! Keep improving your skills daily and aim for mastery.",
      "Great effort across all subjects, continue building strong projects consistently.",
      "Impressive dedication and learning. Focus on refining your technical abilities further.",
      "Keep up the good work, apply your knowledge to real-world projects regularly.",
      "Outstanding learning attitude! Ensure to explore advanced topics and practical implementations.",
      "Solid skills demonstrated! Work on strengthening weak areas and keep improving overall.",
      "Good understanding of concepts. Practice more challenges to become highly proficient.",
      "Amazing progress so far. Maintain consistency and aim for higher achievements.",
      "Your dedication is evident. Continue practicing and expanding your skill set daily.",
      "Strong commitment shown. Focus on practical experience to excel in all domains."
    ];

    const index = stu.id % feedbacks.length;
    return feedbacks[index];
  };

  useEffect(() => {
    document.body.style.backgroundColor = "#f0f2f5";

    axios
      .get("http://localhost:5001/student")
      .then((res) => {
        const studentsData = res.data.map((stu) => {
          const subSkills = ["java", "sql", "testing", "python", "react", "webtech"];
          const totalScore = subSkills.reduce((sum, skill) => sum + convertRating(stu[skill]), 0);
          const feedback = generateFeedback(stu);

          return { ...stu, totalScore, feedback };
        });

        const sorted = studentsData.sort((a, b) => b.totalScore - a.totalScore);
        setStudents(sorted.slice(0, 5));
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold text-light fade show">
        Top 5 Students – Skill Ratings (Table View)
      </h2>

      <div className="table-responsive fade show">
        <table className="table table-striped table-hover table-bordered text-center align-middle shadow bg-white">
          <thead className="table-dark">
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Java</th>
              <th>SQL</th>
              <th>Testing</th>
              <th>Python</th>
              <th>React</th>
              <th>Web Tech</th>
              <th>Total Score</th>
            </tr>
          </thead>

          <tbody className="table-group-divider">
            {students.length > 0 ? (
              students.map((stu, index) => (
                <tr key={stu.id} className="fade show">
                  <td className="fw-bold">
                    <span className="badge text-bg-primary fade show">
                      #{index + 1}
                    </span>
                  </td>

                  <td className="fw-bold">{stu.name}</td>
                  <td>{stu.java || 0}</td>
                  <td>{stu.sql || 0}</td>
                  <td>{stu.testing || 0}</td>
                  <td>{stu.python || 0}</td>
                  <td>{stu.react || 0}</td>
                  <td>{stu.webtech || 0}</td>

                  <td>
                    <span
                      className="badge text-bg-purple fade show"
                      style={{ backgroundColor: "#6f42c1" }}
                    >
                      {stu.totalScore}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr className="fade show">
                <td colSpan="10" className="fw-bold text-muted">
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

export default Home;
