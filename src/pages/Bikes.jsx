import { useState } from 'react'
import Cards from '../components/Cards.jsx'

function Bikes(props) {
  const [selectedType, setSelectedType] = useState('All')

  let filteredBikes = []

  if (selectedType === 'All') {
    filteredBikes = props.bikeList
  } else {
    for (let i = 0; i < props.bikeList.length; i++) {
      if (props.bikeList[i].type === selectedType) {
        filteredBikes.push(props.bikeList[i])
      }
    }
  }

  return (
    <div className="page">
      <h1>Bikes</h1>
      <label htmlFor="bike-type-filter">
        Filter by type:
        <select
          id="bike-type-filter"
          name="bikeType"
          value={selectedType}
          onChange={(event) => setSelectedType(event.target.value)}
        >
          <option value="All">All</option>
          <option value="Scooter">Scooter</option>
          <option value="Bike">Bike</option>
          <option value="Electric">Electric</option>
        </select>
      </label>
      <div className="bike-list">
        {filteredBikes.map((bike) => (
          <Cards key={bike.id} bike={bike} changeRentStatus={props.changeRentStatus} />
        ))}
      </div>
    </div>
  )
}

export default Bikes
