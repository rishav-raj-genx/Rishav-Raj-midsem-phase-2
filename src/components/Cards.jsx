import { Link } from 'react-router'

function Cards(props) {
  const bike = props.bike
  let engineText = bike.engineCC + ' cc'

  if (bike.engineCC === 0) {
    engineText = 'Electric'
  }

  const statusClass = !bike.isAvailable
    ? 'status maintenance'
    : bike.isRented
      ? 'status rented'
      : 'status available'
  const statusLabel = !bike.isAvailable
    ? 'Under Maintenance'
    : bike.isRented
      ? 'Rented'
      : 'Available'

  return (
    <div className="bike-card">
      <h2>{bike.name}</h2>
      <p>Brand: {bike.brand}</p>
      <p>Type: {bike.type}</p>
      <p>Price: ₹{bike.pricePerHour}/hr</p>
      <p>Location: {bike.location}</p>
      <p>Engine: {engineText}</p>
      <span className={statusClass}>
        {statusLabel}
      </span>
      <div className="card-actions">
        <Link to={`/bikes/${bike.id}`} className="details-link">View Details</Link>
        {bike.isAvailable === false ? (
          <p className="maintenance-text">Under Maintenance</p>
        ) : bike.isRented ? (
          <button onClick={() => props.changeRentStatus(bike.id)}>Return</button>
        ) : (
          <button onClick={() => props.changeRentStatus(bike.id)}>Rent</button>
        )}
      </div>
    </div>
  )
}

export default Cards
