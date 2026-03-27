import React from "react";

const MetalCard = ({ metal, loading, error, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <h3>{metal?.name || "Metal"}</h3>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : metal ? (
        <>
          <p>Price: ₹{metal.price}</p>
          <p>Updated: {metal.time}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default MetalCard;