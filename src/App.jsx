
import { useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import './App.css'
import WorkloadAdvisor from './components/WorkloadAdvisor'
import CostCalculator from './components/CostCalculator'
import ScalingSimulator from './components/ScalingSimulator'
import SavedScenarios from './components/SavedScenarios'
import ScenarioDetails from './components/ScenarioDetails'

function DashboardApp() {
  const [activePage, setActivePage] = useState('Dashboard')

  const menu = [
    'Dashboard',
    'Workload Advisor',
    'Cost Calculator',
    'Scaling Simulator',
    'Saved Scenarios'
  ]

  return (
    <div className="app">

      <aside className="sidebar">

        <div className="logo">
          <span className="logo-icon">☁</span>
          <span>CloudWise</span>
        </div>

        <p className="menu-heading">WORKSPACE</p>

        {menu.map((item, index) => (
          <button
            key={item}
            className={`menu-item ${activePage === item ? 'active' : ''}`}
            onClick={() => setActivePage(item)}
          >
            <span>{['▦', '◇', '₹', '↗', '▤'][index]}</span>
            {item}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="status-dot"></div>
          <span>CloudWise Engine Online</span>
        </div>

      </aside>

      <main className="main-content">

        <header className="topbar">

          <div>
            <p className="breadcrumb">Workspace / {activePage}</p>
            <h1>{activePage}</h1>
          </div>

          <div className="profile">
            <div className="avatar">TV</div>
            <div>
              <strong>Cloud Analyst</strong>
              <p>Free Workspace</p>
            </div>
          </div>

        </header>

        {activePage === 'Workload Advisor' ? (

          <WorkloadAdvisor />

        ) : activePage === 'Cost Calculator' ? (

          <CostCalculator />

        ) : activePage === 'Scaling Simulator' ? (

          <ScalingSimulator />

        ) : activePage === 'Saved Scenarios' ? (

          <SavedScenarios />

        ) : (

          <>

            <section className="welcome">

              <div>
                <span className="welcome-tag">
                  CLOUD INTELLIGENCE PLATFORM
                </span>

                <h2>Make smarter cloud decisions.</h2>

                <p>
                  Analyze workloads, optimize costs, and scale your
                  infrastructure with CloudWise.
                </p>

                <button
                  className="primary-btn"
                  onClick={() => setActivePage('Workload Advisor')}
                >
                  + Analyze New Workload
                </button>
              </div>

              <div className="cloud-art">☁️</div>

            </section>

            <section className="stats">

              <div className="stat-card">
                <span>Service Models</span>
                <h3>3</h3>
                <p>IaaS · PaaS · SaaS</p>
              </div>

              <div className="stat-card">
                <span>Deployment Models</span>
                <h3>4</h3>
                <p>Public · Private · Hybrid · Community</p>
              </div>

              <div className="stat-card">
                <span>Rate Card</span>
                <h3>ABES</h3>
                <p>Simulated cloud provider</p>
              </div>

              <div className="stat-card">
                <span>Simulation Period</span>
                <h3>30 Days</h3>
                <p>720 hours of monthly billing</p>
              </div>

            </section>

            <section className="bottom-grid">

              <div className="panel">

                <div className="panel-heading">
                  <div>
                    <h3>Cloud Optimization</h3>
                    <p>Your cloud decision center</p>
                  </div>
                  <span className="badge">READY</span>
                </div>

                <div className="feature">
                  <div className="feature-icon purple">◇</div>
                  <div>
                    <strong>Workload Advisor</strong>
                    <p>Find the best cloud service and deployment model.</p>
                  </div>
                </div>

                <div className="feature">
                  <div className="feature-icon blue">₹</div>
                  <div>
                    <strong>Cost Intelligence</strong>
                    <p>Compare cloud, reserved, SaaS and on-premise costs.</p>
                  </div>
                </div>

                <div className="feature">
                  <div className="feature-icon green">↗</div>
                  <div>
                    <strong>Elastic Scaling</strong>
                    <p>Simulate hourly traffic and scaling delays.</p>
                  </div>
                </div>

              </div>

              <div className="panel">

                <div className="panel-heading">
                  <div>
                    <h3>System Overview</h3>
                    <p>CloudWise platform status</p>
                  </div>
                </div>

                <div className="system-row">
                  <span>Frontend</span>
                  <span className="online">● Running</span>
                </div>

                <div className="system-row">
                  <span>Cost Engine</span>
                  <span className="pending">● Setup Pending</span>
                </div>

                <div className="system-row">
                  <span>Database</span>
                  <span className="online">● Connected</span>
                </div>

                <div className="system-row">
                  <span>Cloud API</span>
                  <span className="online">● Running</span>
                </div>

                <div className="system-note">
                  Your CloudWise workspace is running.
                </div>

              </div>

            </section>

            <footer>
              CloudWise © 2026 · ABES Cloud Hackathon · Problem 2
            </footer>

          </>

        )}

      </main>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardApp />} />
        <Route path="/scenario/:id" element={<ScenarioDetails />} />
        <Route path="*" element={<DashboardApp />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
