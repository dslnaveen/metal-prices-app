import React, {useEffect, useState} from 'react'
import MetalCard from '../components/MetalCard'
import {fetchMetalPrice} from '../services/api'
import {useNavigate} from 'react-router-dom'

const metalsList = ['Gold', 'Silver', 'Platinum', 'Palladium']

const HomeScreen = () => {
  const [data, setData] = useState({})
  const [loading, setLoading] = useState({})
  const [error, setError] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    metalsList.forEach(metal => {
      loadMetal(metal)
    })
  }, [])

  const loadMetal = async metal => {
    setLoading(prev => ({...prev, [metal]: true}))
    setError(prev => ({...prev, [metal]: null}))

    try {
      const result = await fetchMetalPrice(metal)
      setData(prev => ({...prev, [metal]: result}))
    } catch (err) {
      setError(prev => ({...prev, [metal]: err}))
    } finally {
      setLoading(prev => ({...prev, [metal]: false}))
    }
  }

  return (
    <div className="container">
      <h2>Metal Prices Dashboard</h2>

      <div className="grid">
        {metalsList.map(metal => (
          <MetalCard
            key={metal}
            metal={data[metal]}
            loading={loading[metal]}
            error={error[metal]}
            onClick={() => {
  if (data[metal]) {
    navigate("/details", { state: data[metal] });
  }
}}
          />
        ))}
      </div>
    </div>
  )
}

export default HomeScreen
