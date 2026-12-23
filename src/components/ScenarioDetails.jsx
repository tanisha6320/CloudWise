
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function ScenarioDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [scenario, setScenario] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchScenario = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/scenarios/${id}`
        )

        if (!response.ok) {
          throw new Error('Scenario not found')
        }

        const data = await response.json()
        setScenario(data)

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchScenario()
  }, [id])

  if (loading) {
    return <h2>Loading scenario...</h2>
  }

  if (error) {
    return (
      <div>
        <h2>{error}</h2>
        <button onClick={() => navigate('/')}>
          Go to Dashboard
        </button>
      </div>
    )
  }

  return (
    <div className="scenario-details">
      <h1>Shared Scenario</h1>

      <div className="scenario-card">
        <h2>{scenario.name}</h2>

        <p>
          <strong>Users:</strong> {scenario.users}
        </p>

        <p>
          <strong>Storage:</strong> {scenario.storage} GB
        </p>

        <p>
          <strong>Created:</strong>{' '}
          {new Date(scenario.createdAt).toLocaleString()}
        </p>
      </div>

      <button onClick={() => navigate('/')}>
        Back to CloudWise
      </button>
    </div>
  )
}

export default ScenarioDetails
