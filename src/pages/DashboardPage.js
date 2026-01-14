import React, { useContext } from "react";
import { ExamContext } from "../context/ExamContext";
import questionsData from "../data/questions.json";
import HistoryTable from "./HistoryTable";
import "./DashboardPage.css";
import {
  LayoutDashboard,
  History,
  User,
  Key,
  LogOut
} from "lucide-react";

const DashboardPage = ({ activeTab, setActiveTab,  onTakeTest, onEditDetails,onLogout, candidateInfo }) => {
  const { state } = useContext(ExamContext);

  return (
    <div className="dashboard-wrapper">
      <nav className="navbar">
        <div className="logo">Epic Online-Exam</div>
        <div className="nav-links">
          <span>HOME</span>
          <span>ABOUT US</span>
          <span >MY ACCOUNT</span>
          <span onClick={() => onLogout()} style={{ cursor: 'pointer' }}>LOGOUT</span>
        </div>
      </nav>


      <div className="profile-banner">
        <div className="profile-info">
          <img
            src="/epic_web.jpg"
            alt="User"
            className="avatar"
          />
          <div className="user-details">
            <h1> Epic Web Techno</h1>
            <p>✉️ epicweb@example.com</p>
            <p>📞 +1 999-000-0000</p>
          </div>
        </div>
      </div>


      <div className="main-content">
        <aside className="sidebar">
          <ul>
            <li
              className={activeTab === 'dashboard' ? 'active' : ''}
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </li>

            <li
              className={activeTab === 'history' ? 'active' : ''}
              onClick={() => setActiveTab('history')}
            >
              <History size={18} />
              <span>Exam Histories</span>
            </li>

            <li onClick={onEditDetails} style={{ cursor: 'pointer' }}>
              <User size={18} />
              <span>Edit Profile</span>
            </li>

            <li>
              <Key size={18} />
              <span>Change Password</span>
            </li>

            <li onClick={() => window.location.reload()}>
              <LogOut size={18} />
              <span>Logout</span>
            </li>
          </ul>
        </aside>

        <section className="exam-section">
          {activeTab === 'dashboard' ? (
            <div className="table-card">
              <div className="table-header">Available Exams</div>
              <table className="exam-table">
                <thead>
                  <tr>
                    <th>Exam Name</th>
                    <th>No. of Que.</th>
                    <th>Time</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{questionsData?.examName || "N/A"}</td>
                    <td>{questionsData?.questions?.length || 0}</td>
                    <td>{questionsData?.durationMinutes || 0} Minutes</td>
                    <td>
                      <button
                        className="take-test-btn"
                        onClick={onTakeTest}
                        disabled={state.isExamStarted}
                      >
                        Take A Test
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <HistoryTable />
          )}
        </section>
      </div>
    </div>
  );
};

export default DashboardPage;