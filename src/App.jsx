import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';
import { io } from 'socket.io-client';

const socket = io("https://siem-back.vercel.app/");

function App() {

  // Logs from Backend
  const [logs, setLogs] = useState([]);

  const logCount = logs.length;

  // Logs for Selection and Dynamic Display
  const [selectedLog, setSelectedLog] = useState(null);

  // SIEM APP getting Logs from Backend

  useEffect(() => {
    fetch("https://siem-back.vercel.app/siem/getLogs")
      .then((res) => res.json())
      .then(data => setLogs(Array.isArray(data) ? data : data.logs || []))
      .catch((err) => console.error("Error fetching logs:", err));

    // Listening for new Updating Logs via Socket.io

    socket.on("new_log", (log) => {
      setLogs(prevLogs => [...prevLogs, log]);
    });

    return () => {
      socket.off("new_log");
    }

  }, []);

  return (
    <>
      <section className="container">
        <header className="header">
          <div className="logo">
            TrackSIEM
            <span className="subtitle">Security Information and Event Management</span>
          </div>
        </header>

        <section className="dash">

          <section className="left">
            <div className="date">
              <h3 className="date-txt">Friday, 21 November</h3>
            </div>

            <div className="stats-container">
              <div className="stat-box">
                <div className="stat-label">Total Request</div>
                <div className="stat-value">{logCount}</div>
              </div>
              <div className="stat-box">
                <div className="stat-label">Successful</div>
                <div className="stat-value">03</div>
              </div>
              <div className="stat-box">
                <div className="stat-label">Error Request</div>
                <div className="stat-value">03</div>
              </div>
            </div>

            <input
              type="text"
              className="search-box"
              placeholder="Search by userID, IP or Method"
            />

            <div className="main-content">
              <div className="table-section">
                <table>
                  <thead>
                    <tr>
                      <th>IP Address</th>
                      <th>Method</th>
                      <th>Status</th>
                      <th>Time Stamp</th>
                      <th>Log Details</th>
                    </tr>
                  </thead>

                  <tbody>
                    {
                      logs.map((log, index) => (
                        <tr key={index}
                          onClick={() => setSelectedLog(log)}  // <--- Now Log being saved in Dynamic Array for Display
                        >
                          <td>{log.ip}</td>
                          <td>/{log.method}</td>
                          <td className={`status-${log.status}`}>{log.status}</td>
                          <td>{new Date(log.timestamp).toLocaleString()}</td>
                          <td>{log.detail}</td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <div className="sidebar">
            <h2>User Request Headers</h2>
            {/* <pre className="pre">
{selectedLog
  ? `
User-Agent: ${selectedLog.userAgent || selectedLog.headers?.['user-agent']}
IP Address: ${selectedLog.ip}
Method: ${selectedLog.method}
Route: ${selectedLog.route}
Status: ${selectedLog.status}
Timestamp: ${new Date(selectedLog.timestamp).toLocaleString()}

--- HEADERS ---
${Object.entries(selectedLog.headers || {})
  .map(([key, value]) => `${key}: ${value}`)
  .join('\n')}
`
  : "Click a log entry to view details"}
</pre> */}

            <pre className="pre">
              {selectedLog
                ? (() => {
                  const combinedHeaders = {
                    "user-agent": selectedLog.userAgent || selectedLog.headers?.["user-agent"],
                    "x-client-ip": selectedLog.ip,
                    "x-http-method": selectedLog.method,
                    "x-route": selectedLog.route,
                    "x-status-code": selectedLog.status,
                    "x-timestamp": new Date(selectedLog.timestamp).toISOString(),
                    "x-added-detail": selectedLog.detail,
                    "Message": selectedLog.message || "N/A",
                    ...selectedLog.headers
                  };

                  return `
User-Agent: ${combinedHeaders["user-agent"]}
IP Address: ${combinedHeaders["x-client-ip"]}
Method: ${combinedHeaders["x-http-method"]}
Route: ${combinedHeaders["x-route"]}
Status: ${combinedHeaders["x-status-code"]}
Timestamp: ${new Date(selectedLog.timestamp).toLocaleString()}

--- HEADERS ---
${Object.entries(combinedHeaders)
                      .map(([key, value]) => `${key}: ${value}`)
                      .join('\n')}
`;
                })()
                : "Click a log entry to view details"}
            </pre>

          </div>
        </section>
      </section>
    </>
  )
}

export default App
