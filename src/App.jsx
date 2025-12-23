import { useState, useEffect } from 'react';
import './App.css';

function App() {

  // Logs from Backend
  const [logs, setLogs] = useState([]);

  // Selected log for sidebar
  const [selectedLog, setSelectedLog] = useState(null);

  const getFormattedDate = () => {
    const today = new Date();

    const weekday = today.toLocaleDateString('en-US', { weekday: 'long' });
    const day = today.getDate();
    const month = today.toLocaleDateString('en-US', { month: 'long' });

    return `${weekday}, ${day} ${month}`;
  };

  const logCount = logs.length;

  // Fetch logs from backend (polling)
  useEffect(() => {

    const fetchLogs = () => {
      fetch("https://siem-back.vercel.app/siem/getLogs")
        .then(res => res.json())
        .then(data => setLogs(Array.isArray(data) ? data : []))
        .catch(err => console.error("Error fetching logs:", err));
    };

    // Initial fetch
    fetchLogs();

    // Poll every 2 seconds
    const interval = setInterval(fetchLogs, 2000);

    // Cleanup
    return () => clearInterval(interval);

  }, []);

  return (
    <>
      <section className="container">
        <header className="header">
          <div className="logo">
            TrackSIEM
            <span className="subtitle">
              Security Information and Event Management
            </span>
          </div>
        </header>

        <section className="dash">

          <section className="left">

            <div className="date">
              <h3 className="date-txt">{getFormattedDate()}</h3>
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
                    {logs.map((log, index) => (
                      <tr
                        key={index}
                        onClick={() => setSelectedLog(log)}
                      >
                        <td>{log.ip}</td>
                        <td>/{log.method}</td>
                        <td className={`status-${log.status}`}>
                          {log.status}
                        </td>
                        <td>
                          {new Date(log.timestamp).toLocaleString()}
                        </td>
                        <td>{log.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <div className="sidebar">
            <h2>User Request Headers</h2>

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
  );
}

export default App;
