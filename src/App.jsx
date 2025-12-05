import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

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
                <div className="stat-value">06</div>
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
                      <th>User ID</th>
                      <th>User Name</th>
                      <th>IP Address</th>
                      <th>Method</th>
                      <th>Status</th>
                      <th>Time Stamp</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>6iTkTyHtLVuN9FjfnwMY</td>
                      <td>John Doe</td>
                      <td>192.168.32.44</td>
                      <td>/GET</td>
                      <td className="status-200">200</td>
                      <td>11/20/2025, 2:42:18 PM</td>
                    </tr>
                    <tr>
                      <td>6iTkTyHtLVuN9FjfnwMY</td>
                      <td>Test User 02</td>
                      <td>192.168.32.44</td>
                      <td>/POST</td>
                      <td className="status-302">302</td>
                      <td>11/20/2025, 2:42:18 PM</td>
                    </tr>
                    <tr>
                      <td>6iTkTyHtLVuN9FjfnwMY</td>
                      <td>Test User 03</td>
                      <td>192.168.32.44</td>
                      <td>/DELETE</td>
                      <td className="status-400">400</td>
                      <td>11/20/2025, 2:42:18 PM</td>
                    </tr>
                    <tr>
                      <td>6iTkTyHtLVuN9FjfnwMY</td>
                      <td>Test User 03</td>
                      <td>192.168.32.44</td>
                      <td>/DELETE</td>
                      <td className="status-400">400</td>
                      <td>11/20/2025, 2:42:18 PM</td>
                    </tr>
                    <tr>
                      <td>6iTkTyHtLVuN9FjfnwMY</td>
                      <td>Test User 03</td>
                      <td>192.168.32.44</td>
                      <td>/DELETE</td>
                      <td className="status-400">400</td>
                      <td>11/20/2025, 2:42:18 PM</td>
                    </tr>
                    
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <div className="sidebar">
            <h2>User Request Headers</h2>
            <pre className='pre'>
{`User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36
Language: en-US
Platform: Win32
Timezone: Asia/Karachi


host: localhost:3000
connection: keep-alive
sec-ch-ua-platform: "Windows"
user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36
sec-ch-ua: "Chromium";v="142", "Brave";v="142", "Not_A Brand";v="99"
sec-ch-ua-mobile: ?0
accept: */*
sec-gpc: 1
accept-language: en-US,en;q=0.7
sec-fetch-site: same-origin
sec-fetch-mode: cors
sec-fetch-dest: empty
referer: http://localhost:3000/
accept-encoding: gzip, deflate, br, zstd
if-none-match: W/"258-rM6Wbgid1B8PEnn04P5j3BN0/Ic"`}

            </pre>
          </div>
        </section>
      </section>
    </>
  )
}

export default App
