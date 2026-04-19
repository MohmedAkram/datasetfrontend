import React, { useState } from "react";
import axios from "axios";

const API = "https://dataset-backend-nu.vercel.app/";

export default function App() {
  // ================= USERS =================
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [gender, setGender] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [age, setAge] = useState("");
  const [country, setCountry] = useState("");

  // ================= USAGE =================
  const [usageEmail, setUsageEmail] = useState("");
  const [datasetId, setDatasetId] = useState("");
  const [projectName, setProjectName] = useState("");
  const [projectCategory, setProjectCategory] = useState("");

  // ================= FILTER INPUTS =================
  const [orgType, setOrgType] = useState("");
  const [format, setFormat] = useState("");
  const [tag, setTag] = useState("");

  // ================= OUTPUT =================
  const [result, setResult] = useState([]);

  // ================= USERS =================
  const registerUser = async () => {
    await axios.post(`${API}/users`, {
      email,
      username,
      gender,
      birthdate,
      age,
      country
    });
    alert("User registered");
  };

  // ================= USAGE =================
  const addUsage = async () => {
    await axios.post(`${API}/usage`, {
      userEmail: usageEmail,
      datasetId,
      projectName,
      projectCategory
    });
    alert("Usage added");
  };

  const viewUserUsage = async () => {
    const res = await axios.get(`${API}/usage/${usageEmail}`);
    setResult(res.data);
  };

  // ================= DATASET ANALYTICS =================

  const fetchByOrgType = async () => {
    const res = await axios.get(`${API}/datasets/org/${orgType}`);
    setResult(res.data);
  };

  const fetchTopOrgs = async () => {
    const res = await axios.get(`${API}/stats/top-orgs`);
    setResult(res.data);
  };

  const fetchByFormat = async () => {
    const res = await axios.get(`${API}/datasets/format/${format}`);
    setResult(res.data);
  };

  const fetchByTag = async () => {
    const res = await axios.get(`${API}/datasets/tag/${tag}`);
    setResult(res.data);
  };

  const fetchTopDatasets = async () => {
    const res = await axios.get(`${API}/stats/top-datasets`);
    setResult(res.data);
  };

  const fetchDistribution = async () => {
    const res = await axios.get(`${API}/stats/usage-distribution`);
    setResult(res.data);
  };

  const fetchTopTags = async () => {
    const res = await axios.get(`${API}/stats/top-tags`);
    setResult(res.data);
  };

  // ================= UI =================
  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>

      {/* ================= REGISTER USER ================= */}
      <Section title="Register User">
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input placeholder="Gender" onChange={e => setGender(e.target.value)} />
        <input type="date" onChange={e => setBirthdate(e.target.value)} />
        <input type="number" placeholder="Age" onChange={e => setAge(e.target.value)} />
        <input placeholder="Country" onChange={e => setCountry(e.target.value)} />
        <button onClick={registerUser}>Register</button>
      </Section>

      {/* ================= ADD USAGE ================= */}
      <Section title="Add Dataset Usage">
        <input placeholder="User Email" onChange={e => setUsageEmail(e.target.value)} />
        <input placeholder="Dataset ID" onChange={e => setDatasetId(e.target.value)} />
        <input placeholder="Project Name" onChange={e => setProjectName(e.target.value)} />
        <input placeholder="Project Category" onChange={e => setProjectCategory(e.target.value)} />
        <button onClick={addUsage}>Add Usage</button>
      </Section>

      {/* ================= VIEW USER USAGE ================= */}
      <Section title="View User Usage">
        <input placeholder="User Email" onChange={e => setUsageEmail(e.target.value)} />
        <button onClick={viewUserUsage}>Fetch</button>
      </Section>

      {/* ================= ORG TYPE ================= */}
      <Section title="Datasets by Organization Type">
        <input placeholder="Org Type (e.g. public, private)" onChange={e => setOrgType(e.target.value)} />
        <button onClick={fetchByOrgType}>Search</button>
      </Section>

      {/* ================= TOP ORGS ================= */}
      <Section title="Top 5 Organizations">
        <button onClick={fetchTopOrgs}>Load</button>
      </Section>

      {/* ================= FORMAT ================= */}
      <Section title="Datasets by Format (License)">
        <input placeholder="Format (e.g. public, open, etc)" onChange={e => setFormat(e.target.value)} />
        <button onClick={fetchByFormat}>Search</button>
      </Section>

      {/* ================= TAG ================= */}
      <Section title="Datasets by Tag">
        <input placeholder="Tag" onChange={e => setTag(e.target.value)} />
        <button onClick={fetchByTag}>Search</button>
      </Section>

      {/* ================= TOP DATASETS ================= */}
      <Section title="Top 5 Datasets by Users">
        <button onClick={fetchTopDatasets}>Load</button>
      </Section>

      {/* ================= DISTRIBUTION ================= */}
      <Section title="Usage Distribution by Project Type">
        <button onClick={fetchDistribution}>Load</button>
      </Section>

      {/* ================= TOP TAGS ================= */}
      <Section title="Top 10 Tags">
        <button onClick={fetchTopTags}>Load</button>
      </Section>

      {/* ================= OUTPUT ================= */}
  {result && result.length > 0 ? (
  <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
    <thead>
      <tr>
        {Object.keys(result[0]).map((key) => (
          <th key={key} style={{ background: "#eee" }}>
            {key}
          </th>
        ))}
      </tr>
    </thead>

    <tbody>
      {result.map((row, i) => (
        <tr key={i}>
          {Object.values(row).map((val, j) => (
            <td key={j}>{val}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
) : (
  <p>No data</p>
)}

    </div>
  );
}

// ================= REUSABLE UI BLOCK =================
function Section({ title, children }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: 15,
      marginBottom: 15,
      borderRadius: 8
    }}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}