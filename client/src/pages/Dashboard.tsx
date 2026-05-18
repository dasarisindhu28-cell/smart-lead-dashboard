import { useEffect, useState } from "react";
import {
  createLead,
  deleteLead,
  getLeads,
  updateLead,
} from "../services/leadService";
import "./Dashboard.css";

type Lead = {
  _id: string;
  name: string;
  email: string;
  status: "New" | "Contacted" | "Qualified" | "Lost";
  source: "Website" | "Instagram" | "Referral";
};

function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Lead["status"]>("New");
  const [source, setSource] = useState<Lead["source"]>("Website");
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token") || "";

  const fetchLeads = async () => {
    const res = await getLeads(token, { search });
    setLeads(res.data.leads);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const addLead = async (e: React.FormEvent) => {
    e.preventDefault();
    await createLead(token, { name, email, status, source });
    setName("");
    setEmail("");
    fetchLeads();
  };

  const removeLead = async (id: string) => {
    await deleteLead(token, id);
    fetchLeads();
  };

  const changeStatus = async (id: string, newStatus: Lead["status"]) => {
    await updateLead(token, id, { status: newStatus });
    fetchLeads();
  };

  const goToDashboard = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToLeads = () => {
    document.querySelector(".table-card")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const goToSearch = () => {
    document.querySelector(".search-box")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const openSettings = () => {
    alert("Settings feature will be added later");
  };

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <h1>Smart Leads</h1>
        <p>CRM Dashboard</p>

        <div className="sidebar-menu">
          <span onClick={goToDashboard}>📊 Dashboard</span>
          <span onClick={goToLeads}>👥 Leads</span>
          <span onClick={goToSearch}>🔍 Search</span>
          <span onClick={openSettings}>⚙️ Settings</span>
        </div>
      </aside>

      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h2>Lead Management</h2>
            <p>Track, manage and convert your leads professionally</p>
          </div>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/";
            }}
          >
            Logout
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card blue">
            <p>Total Leads</p>
            <h3>{leads.length}</h3>
          </div>

          <div className="stat-card green">
            <p>Qualified</p>
            <h3>{leads.filter((l) => l.status === "Qualified").length}</h3>
          </div>

          <div className="stat-card orange">
            <p>Contacted</p>
            <h3>{leads.filter((l) => l.status === "Contacted").length}</h3>
          </div>

          <div className="stat-card red">
            <p>Lost</p>
            <h3>{leads.filter((l) => l.status === "Lost").length}</h3>
          </div>
        </div>

        <section className="form-card">
          <h3>Add New Lead</h3>

          <form onSubmit={addLead} className="lead-form">
            <input
              placeholder="Lead name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              placeholder="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Lead["status"])}
            >
              <option>New</option>
              <option>Contacted</option>
              <option>Qualified</option>
              <option>Lost</option>
            </select>

            <select
              value={source}
              onChange={(e) => setSource(e.target.value as Lead["source"])}
            >
              <option>Website</option>
              <option>Instagram</option>
              <option>Referral</option>
            </select>

            <button type="submit">Add Lead</button>
          </form>
        </section>

        <section className="table-card">
          <div className="table-top">
            <h3>Leads List</h3>

            <div className="search-box">
              <input
                placeholder="Search name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button onClick={fetchLeads}>Search</button>
            </div>
          </div>

          {leads.length === 0 ? (
            <p className="empty-state">No leads found. Add your first lead.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Source</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {leads.map((lead) => (
                  <tr key={lead._id}>
                    <td>{lead.name}</td>
                    <td>{lead.email}</td>
                    <td>
                      <select
                        className="status-select"
                        value={lead.status}
                        onChange={(e) =>
                          changeStatus(
                            lead._id,
                            e.target.value as Lead["status"]
                          )
                        }
                      >
                        <option>New</option>
                        <option>Contacted</option>
                        <option>Qualified</option>
                        <option>Lost</option>
                      </select>
                    </td>
                    <td>{lead.source}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => removeLead(lead._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <div style={{ textAlign: "center", marginTop: "20px", color: "#64748b" }}>
          Built by Sindhu Priya • MERN Stack Project
        </div>
      </main>
    </div>
  );
}

export default Dashboard;