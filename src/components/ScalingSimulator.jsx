
import { useState } from 'react'

function ScalingSimulator() {
  const [capacity, setCapacity] = useState(100)

  // Traffic is measured in requests per second
  const traffic = [
    20, 15, 10, 8, 10, 20, 40, 80,
    120, 180, 250, 300, 350, 320,
    280, 240, 200, 160, 120, 90,
    60, 40, 30, 20
  ]

  const targetCapacity = capacity * 0.7

  // Required instances at 70% utilization
  const required = traffic.map(value =>
    Math.max(1, Math.ceil(value / targetCapacity))
  )

  const peakInstances = Math.max(...required)

  // One-hour scale-up delay
  let active = 1

  const actual = required.map((needed, index) => {
    if (index > 0) {
      const previousRequired = required[index - 1]

      if (previousRequired > active) {
        active = previousRequired
      } else if (needed < active) {
        active = needed
      }
    }

    return active
  })

  // Instance-hour calculations
  const requiredTotal = required.reduce(
    (sum, value) => sum + value, 0
  )

  const actualTotal = actual.reduce(
    (sum, value) => sum + value, 0
  )

  const fixedTotal = peakInstances * 24

  // Fixed infrastructure waste
  const waste = fixedTotal > 0
    ? ((fixedTotal - requiredTotal) / fixedTotal) * 100
    : 0

  // Savings from autoscaling compared to fixed peak
  const savings = fixedTotal > 0
    ? ((fixedTotal - actualTotal) / fixedTotal) * 100
    : 0

  // SLA breach hours due to scaling delay
  const breaches = required.filter(
    (needed, index) => needed > actual[index]
  ).length

  const maxBar = peakInstances || 1

  return (
    <div className="advisor-page">

      <div className="advisor-heading">
        <span>ELASTICITY ENGINE</span>
        <h2>Scaling Simulator</h2>
        <p>
          Analyze 24-hour traffic and automatic infrastructure scaling.
        </p>
      </div>

      <div className="advisor-form">
        <div className="form-group">
          <label>VM Instance Type</label>

          <select
            value={capacity}
            onChange={(e) => setCapacity(Number(e.target.value))}
          >
            <option value={100}>Small - 100 req/sec</option>
            <option value={200}>Medium - 200 req/sec</option>
            <option value={400}>Large - 400 req/sec</option>
          </select>
        </div>
      </div>

      <div className="stats">

        <div className="stat-card">
          <span>Peak Instances</span>
          <h3>{peakInstances}</h3>
        </div>

        <div className="stat-card">
          <span>Required Instance Hours</span>
          <h3>{requiredTotal}</h3>
        </div>

        <div className="stat-card">
          <span>Actual Instance Hours</span>
          <h3>{actualTotal}</h3>
        </div>

        <div className="stat-card">
          <span>Fixed Instance Hours</span>
          <h3>{fixedTotal}</h3>
        </div>

        <div className="stat-card">
          <span>Fixed Infrastructure Waste</span>
          <h3>{waste.toFixed(1)}%</h3>
        </div>

        <div className="stat-card">
          <span>Autoscaling Savings</span>
          <h3>{savings.toFixed(1)}%</h3>
        </div>

      </div>

      <div className="panel scaling-table">
        <h3>24-Hour Scaling Analysis</h3>

        <p>
          Target utilization: 70% | Scale-up delay: 1 hour
        </p>

        <div style={{
          display: 'flex',
          gap: '20px',
          margin: '16px 0',
          flexWrap: 'wrap'
        }}>
          <span>🟦 Required instances</span>
          <span>🟩 Actual instances</span>
          <span>🟥 SLA breach</span>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Hour</th>
                <th>Traffic (req/s)</th>
                <th>Required</th>
                <th>Actual</th>
                <th>Scaling Chart</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {required.map((needed, index) => (
                <tr key={index}>
                  <td>{index}:00</td>

                  <td>{traffic[index]}</td>

                  <td>{needed}</td>

                  <td>{actual[index]}</td>

                  <td>
                    <div style={{
                      width: '120px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px'
                    }}>
                      <div style={{
                        height: '8px',
                        width: `${(needed / maxBar) * 100}%`,
                        background: '#3b82f6',
                        borderRadius: '5px'
                      }} />

                      <div style={{
                        height: '8px',
                        width: `${(actual[index] / maxBar) * 100}%`,
                        background: needed > actual[index]
                          ? '#ef4444'
                          : '#22c55e',
                        borderRadius: '5px'
                      }} />
                    </div>
                  </td>

                  <td>
                    {needed > actual[index]
                      ? 'SLA Breach'
                      : 'Healthy'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="system-note">
        <h3>Scaling Performance</h3>
        <p>SLA Breach Hours: {breaches}</p>
        <p>Scale-up delay: 1 hour</p>
        <p>Fixed infrastructure waste: {waste.toFixed(1)}%</p>
        <p>Autoscaling savings: {savings.toFixed(1)}%</p>
      </div>

    </div>
  )
}

export default ScalingSimulator
