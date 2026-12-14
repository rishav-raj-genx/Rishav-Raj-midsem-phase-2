import { Link } from 'react-router'

function Rented(props) {
  const rentedBikes = []
  let totalPrice = 0

  for (let i = 0; i < props.bikeList.length; i++) {
    if (props.bikeList[i].isRented === true) {
      rentedBikes.push(props.bikeList[i])
      totalPrice = totalPrice + props.bikeList[i].pricePerHour
    }
  }

  return (
    <div className="page">
      <h1>Rented Bikes</h1>
      {rentedBikes.length === 0 ? (
        <p>No bikes rented</p>
      ) : (
        <>
          <p className="rented-total"><strong>Total Price Per Hour: ₹{totalPrice}</strong></p>
          <div className="bike-list">
            {rentedBikes.map((bike) => (
              <div className="bike-card" key={bike.id}>
                <h2>{bike.name}</h2>
                <p>Brand: {bike.brand}</p>
                <p>Type: {bike.type}</p>
                <p>Price: ₹{bike.pricePerHour}/hr</p>
                <p>Location: {bike.location}</p>
                <div className="card-actions">
                  <Link to={`/bikes/${bike.id}`} className="details-link">View Details</Link>
                  <button onClick={() => props.changeRentStatus(bike.id)}>Return</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Rented
