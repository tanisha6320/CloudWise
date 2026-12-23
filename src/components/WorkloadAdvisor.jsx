
import { useState } from 'react'

function WorkloadAdvisor() {
  const [form, setForm] = useState({
    appName: '',
    users: '',
    storage: '',
    dataOut: '',
    osControl: 'no',
    campusData: 'no',
    workload: 'college ERP'
  })

  const [result, setResult] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    let service = 'PaaS'
    let deployment = 'Public Cloud'
    let reason = 'Managed platform reduces infrastructure management.'

    if (form.osControl === 'yes') {
      service = 'IaaS'
      reason = 'OS-level control is required, so IaaS is recommended.'
    }

    if (form.campusData === 'yes') {
      deployment = form.osControl === 'yes' ? 'Private Cloud' : 'Hybrid Cloud'
      reason += ' Campus data requirements influence the deployment model.'
    }

    setResult({ service, deployment, reason })
  }

  return (
    <div className="advisor-page">
      <div className="advisor-heading">
        <span>SMART CLOUD RECOMMENDATION</span>
        <h2>Workload Advisor</h2>
        <p>Tell us about your application. CloudWise will analyze your requirements.</p>
      </div>

      <form className="advisor-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Application Name</label>
          <input
            name="appName"
            value={form.appName}
            onChange={handleChange}
            placeholder="e.g. College ERP"
            required
          />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>Number of Users</label>
            <input
              type="number"
              name="users"
              value={form.users}
              onChange={handleChange}
              placeholder="e.g. 800"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Storage Required (GB)</label>
            <input
              type="number"
              name="storage"
              value={form.storage}
              onChange={handleChange}
              placeholder="e.g. 100"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Data Transfer Out (GB)</label>
            <input
              type="number"
              name="dataOut"
              value={form.dataOut}
              onChange={handleChange}
              placeholder="e.g. 50"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Workload Type</label>
            <select name="workload" value={form.workload} onChange={handleChange}>
              <option>college ERP</option>
              <option>food delivery</option>
              <option>e-commerce</option>
              <option>video streaming</option>
              <option>social media</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Do you need OS-level control?</label>
          <select name="osControl" value={form.osControl} onChange={handleChange}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>

        <div className="form-group">
          <label>Must data stay on campus?</label>
          <select name="campusData" value={form.campusData} onChange={handleChange}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>

        <button type="submit" className="primary-btn">
          Generate Recommendation →
        </button>
      </form>

      {result && (
        <div className="recommendation">
          <span className="welcome-tag">YOUR CLOUD RECOMMENDATION</span>
          <h2>{result.service}</h2>
          <p>Recommended Service Model</p>

          <h3>{result.deployment}</h3>
          <p>Recommended Deployment Model</p>

          <div className="system-note">{result.reason}</div>
        </div>
      )}
    </div>
  )
}

export default WorkloadAdvisor
