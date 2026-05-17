



import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const DataCreate= () => {

        const naviget=useNavigate()
       const [data, setdata] = useState({
    name: "",
    email: "",
    contact: "",
    gender:"",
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
     skill:[]
  });

    function handlesubmit(e){
      e.preventDefault()
      axios.post("http://localhost:5001/student/",data).then((v)=>{
        console.log(v.data)
        naviget("/dataHome")
      })
    }


    function handleWebTech(e) {
  const { value, checked } = e.target;

  if (checked) {
    setdata({ ...data, skill: [...data.skill, value] });
  } else {
    setdata({...data,skill: data.skill.filter((tech) => tech !== value)
    });
  }
}



const handleImage = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const imageUrl = URL.createObjectURL(file);
  setdata({ ...data, profile: imageUrl });  // store the blob URL
};



   function back(){
    naviget("/dataHome")
   }



  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Student Form</h2>

    
      <div className="mx-auto" style={{ maxWidth: "600px" }}>
        <form   onSubmit={handlesubmit}  className="p-4 border rounded shadow-sm    p-3 mb-2 bg-light text-info-emphasis"  class="text-bg-ligth p-3"
               style={{ backgroundColor: "" }}>
<div className="mb-3">
  <label className="form-label fw-bold">Name:</label>
  <input
    type="text"
    className="form-control"
    placeholder="Enter student name"
    value={data.name}
    onChange={(e) => setdata({ ...data, name: e.target.value })}
  />
</div>

<div className="mb-3">
  <label className="form-label fw-bold">Email:</label>
  <input
    type="email"
    className="form-control"
    placeholder="Enter email address"
    value={data.email}
    onChange={(e) => setdata({ ...data, email: e.target.value })}
  />
</div>

<div className="mb-3">
  <label className="form-label fw-bold">Contact:</label>
  <input
    type="text"
    className="form-control"
    placeholder="Enter contact number"
    value={data.contact}
    onChange={(e) => setdata({ ...data, contact: e.target.value })}
  />
</div>

<div className="mb-3">
         <label className="form-label fw-bold">Gender:</label>
         <div className="d-flex gap-4">
         <div className="form-check form-check-inline">
        <input className="form-check-input" type="radio" name="gender" value="Male"
          checked={data.gender === "Male"}onChange={(e) => setdata({ ...data, gender: e.target.value })} />
        <label className="form-check-label">Male</label>
         </div>

        <div className="form-check form-check-inline">
         <input className="form-check-input"  type="radio" name="gender" value="Female"
        checked={data.gender === "Female"}
        onChange={(e) => setdata({ ...data, gender: e.target.value })}/>
        <label className="form-check-label">Female</label>
        </div>
     
         <div className="form-check form-check-inline">
        <input className="form-check-input" type="radio" name="gender"value="Other"
         checked={data.gender === "Other"}
         onChange={(e) => setdata({ ...data, gender: e.target.value })}/>
        <label className="form-check-label">Other</label>
        </div>
         </div>
        </div>


<div className="mb-3">
  <label className="form-label fw-semibold">Upload Profile Image</label>
  <input
    type="file"
    className="form-control"
    accept="image/*"
    onChange={handleImage}
  />

  {data.profile && (   // FIXED HERE
    <div className="mt-3 text-center">
      <img
        src={data.profile}   // FIXED HERE
        alt="preview"
        className="img-thumbnail shadow"
        style={{
          width: "140px",
          height: "140px",
          objectFit: "cover",
          borderRadius: "10px"
        }}
      />
    </div>
  )}
</div>





<div className="mb-3">
  <label className="form-label fw-bold">Address:</label>
  <input
    type="text"
    className="form-control"
    placeholder="Enter address"
    value={data.address}
    onChange={(e) => setdata({ ...data, address: e.target.value })}
  />
</div>

<div className="mb-3">
  <label className="form-label fw-bold">Qualification:</label>
  <select
    className="form-control"
    value={data.qualification}
    onChange={(e) => setdata({ ...data, qualification: e.target.value })}
  >
    <option value="">-- Select Qualification --</option>
    <option value="B.Tech">B.Tech</option>
    <option value="BCA">BCA</option>
    <option value="BBA">BBA</option>
    <option value="B.Sc">B.Sc</option>
    <option value="BE">BE</option>
    <option value="MCA">MCA</option>
  </select>
</div>


<div className="mb-3">
  <label className="form-label fw-bold">Degree Percentage:</label>
  <input
    type="text"
    className="form-control"
    placeholder="Enter degree percentage (e.g., 85%)"
    value={data.percentage}
    onChange={(e) => setdata({ ...data, percentage: e.target.value })}
  />
</div>

<div className="mb-3">
  <label className="form-label fw-bold">Achievements:</label>
  <input
    type="text"
    className="form-control"
    placeholder="Enter achievements"
    value={data.achievement}
    onChange={(e) => setdata({ ...data, achievement: e.target.value })}
  />
</div>

<div className="mb-3">
  <label className="form-label fw-bold">Certification:</label>
  <input
    type="text"
    className="form-control"
    placeholder="Enter certifications"
    value={data.certification}
    onChange={(e) => setdata({ ...data, certification: e.target.value })}
  />
</div>

<div className="mb-3">
  <label className="form-label fw-bold">Project:</label>
  <input
    type="text"
    className="form-control"
    placeholder="Enter project title"
    value={data.project}
    onChange={(e) => setdata({ ...data, project: e.target.value })}
  />
</div>  

<div className="mb-3">
  <label className="form-label fw-bold">Skill:</label>
  <div className="d-flex gap-4">

    <div className="form-check form-check-inline">
      <input
        className="form-check-input"
        type="checkbox"
        value="HTML"
        checked={data.skill.includes("HTML")}
        onChange={handleWebTech}
      />
      <label className="form-check-label">HTML</label>
    </div>

    <div className="form-check form-check-inline">
      <input
        className="form-check-input"
        type="checkbox"
        value="CSS"
        checked={data.skill.includes("CSS")}
        onChange={handleWebTech}
      />
      <label className="form-check-label">CSS</label>
    </div>

    <div className="form-check form-check-inline">
      <input
        className="form-check-input"
        type="checkbox"
        value="JavaScript"
        checked={data.skill.includes("JavaScript")}
        onChange={handleWebTech}
      />
      <label className="form-check-label">JavaScript</label>
    </div>

  </div>
</div>
{/* Rating Dropdowns */}
        {["react", "webtech", "java", "python", "sql", "testing"].map((field) => (
          <div className="mb-3" key={field}>
            <label className="form-label text-capitalize">{field}</label>
            <select
              className="form-select"
              value={data[field]}
              onChange={(e) => setdata({ ...data, [field]: e.target.value })}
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



    <div className="d-flex gap-2">
  <button type="submit" className="btn btn-success flex-grow-1 fs-4">Submit</button>
  <button type="button" className="btn btn-dark flex-grow-1 fs-4" onClick={back}>Back</button>
</div>



        </form>
      </div>
    </div>
  );
};

export default DataCreate;



