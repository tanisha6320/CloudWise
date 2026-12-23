
import { useState, useEffect } from 'react'

function SavedScenarios() {
  const [scenarios, setScenarios] = useState([])
  const [name, setName] = useState('')
  const [users, setUsers] = useState(800)
  const [storage, setStorage] = useState(100)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copiedId, setCopiedId] = useState('')

  const API = 'http://localhost:5000/api/scenarios'

  // Fetch saved scenarios
  useEffect(() => {
    const fetchScenarios = async () => {
      try {
        const response = await fetch(API)

        if (!response.ok) {
          throw new Error('Failed to fetch scenarios')
        }

        const data = await response.json()
        setScenarios(data)
      } catch (err) {
        setError(err.message)
      }
    }

    fetchScenarios()
  }, [])

  // Save scenario
  const saveScenario = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          users: Number(users),
          storage: Number(storage)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to save scenario')
      }

      setScenarios((prev) => [data.scenario, ...prev])
      setName('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Copy shareable link
  const copyLink = async (id) => {
    const link = `${window.location.origin}/scenario/${id}`

    try {
      await navigator.clipboard.writeText(link)
      setCopiedId(id)

      setTimeout(() => {
        setCopiedId('')
      }, 2000)
    } catch {
      setError('Unable to copy link. Please copy it from the browser address bar.')
    }
  }

  // Delete scenario
  const deleteScenario = async (id) => {
    setError('')

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete scenario')
      }

      setScenarios((prev) => prev.filter((item) => item._id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="advisor-page">

      <div className="advisor-heading">
        <span>WORKLOAD MANAGEMENT</span>
        <h2>Saved Scenarios</h2>
        <p>Save, share and manage your cloud workload configurations.</p>
      </div>

      <form className="advisor-form" onSubmit={saveScenario}>

        <div className="form-group">
          <label>Scenario Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. College ERP"
            required
          />
        </div>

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
          <label>Storage (GB)</label>
          <input
            type="number"
            min="0"
            value={storage}
            onChange={(e) => setStorage(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="primary-btn"
          disabled={loading}
        >
          {loading ? 'Saving...' : '+ Save Scenario'}
        </button>

      </form>

      {error && <p className="error-message">{error}</p>}

      <div className="panel scaling-table">

        <h3>Your Saved Scenarios ({scenarios.length})</h3>

        {scenarios.length === 0 ? (

          <p>No scenarios saved yet. Create your first scenario above.</p>

        ) : (

          scenarios.map((item) => (

            <div className="feature" key={item._id}>

              <div>
                <strong>{item.name}</strong>

                <p>
                  Users: {item.users} | Storage: {item.storage} GB
                </p>
              </div>

              <div style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap'
              }}>

                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => window.open(
                    `/scenario/${item._id}`,
                    '_blank'
                  )}
                >
                  Open
                </button>

                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => copyLink(item._id)}
                >
                  {copiedId === item._id ? 'Copied!' : 'Copy Link'}
                </button>

                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => deleteScenario(item._id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  )
}

export default SavedScenarios
