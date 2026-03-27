import React from "react";
import { useLocation } from "react-router-dom";

const DetailsScreen = () => {
  const location = useLocation();
  const metal = location.state;

  if (!metal) return <p>No data available</p>;

  const date = new Date();

  return (
    <div className="container">
      <h2>{metal.name} Details</h2>

      <p>Price: ₹{metal.price}</p>
      <p>Previous Open: ₹{metal.open}</p>
      <p>Previous Close: ₹{metal.close}</p>

      <p>Date: {date.toDateString()}</p>
      <p>Time: {metal.time}</p>
    </div>
  );
};

export default DetailsScreen;