import { useState } from 'react'

function CostCalculator() {
  const [users, setUsers] = useState(800)
  const [storage, setStorage] = useState(100)
  const [dataOut, setDataOut] = useState(50)
  const [breakdown, setBreakdown] = useState([])
  const [assumption, setAssumption] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const calculateCost = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setBreakdown([])

    try {
      const response = await fetch('http://localhost:5000/api/estimate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          users: Number(users),
          storageGB: Number(storage),
          dataOutGB: Number(dataOut)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Cost calculation failed')
      }

      setBreakdown(data.breakdown)
      setAssumption(data.assumption || '')
    } catch (err) {
      setError(err.message || 'Unable to connect to CloudWise API')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="cost-calculator">
      <section className="panel">
        <h2>Cloud Cost Calculator</h2>
        <p>Estimate and compare monthly infrastructure costs.</p>

        <form onSubmit={calculateCost}>
          <div className="form-group">
            <label>Number of Users</label>
            <input
              type="number"
              min="1"
              value={users}
              onChange={(e) => setUsers(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Storage Required (GB)</label>
            <input
              type="number"
              min="0"
              value={storage}
              onChange={(e) => setStorage(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Monthly Data Transfer Out (GB)</label>
            <input
              type="number"
              min="0"
              value={dataOut}
              onChange={(e) => setDataOut(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'Calculating...' : 'Calculate Cost'}
          </button>
        </form>

        {error && <p style={{ color: 'red' }}>{error}</p>}
      </section>

      {breakdown.length > 0 && (
        <section className="panel" style={{ marginTop: '20px' }}>
          <h2>Monthly Cost Comparison</h2>

          {assumption && (
            <p style={{ fontSize: '13px', color: '#777' }}>
              Assumption: {assumption}
            </p>
          )}

          <div className="stats">
            {breakdown.map((item) => (
              <div className="stat-card" key={item.name}>
                <span>{item.name}</span>
                <h3>
                  ₹{Number(item.total).toLocaleString('en-IN', {
                    maximumFractionDigits: 2
                  })}
                </h3>
                <p>Estimated monthly cost</p>
                <p>Compute: ₹{Number(item.compute).toLocaleString('en-IN')}</p>
                <p>Storage: ₹{Number(item.storage).toLocaleString('en-IN')}</p>
                <p>Transfer: ₹{Number(item.transfer).toLocaleString('en-IN')}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default CostCalculator