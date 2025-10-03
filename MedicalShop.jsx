import React, { useState } from "react";

function MedicalShop() {
  // Initial medicines
  const [inventory, setInventory] = useState([
    { id: 1, name: "Paracetamol", quantity: 50, price: 2.5 },
    { id: 2, name: "Aspirin", quantity: 30, price: 3 },
    { id: 3, name: "Band-Aid", quantity: 100, price: 1 },
  ]);

  // New medicine state
  const [newMedicine, setNewMedicine] = useState({
    name: "",
    quantity: "",
    price: "",
  });

  // Handle input change
  const handleNewMedicineChange = (e) => {
    const { name, value } = e.target;
    setNewMedicine({ ...newMedicine, [name]: value });
  };

  // Add new medicine
  const handleAddMedicine = () => {
    const { name, quantity, price } = newMedicine;

    // Validation
    if (!name || !quantity || !price) {
      alert("Please fill in all fields");
      return;
    }

    // New ID generate
    const newId = Math.max(...inventory.map((item) => item.id)) + 1;

    const medicine = {
      id: newId,
      name,
      quantity: parseInt(quantity),
      price: parseFloat(price),
    };

    // Update state
    setInventory([...inventory, medicine]);

    // Reset form
    setNewMedicine({ name: "", quantity: "", price: "" });
  };

  return (
    <div className="container my-4">
      <h1 className="text-primary text-center">Medical Shop Inventory</h1>

      {/* Inventory Table */}
      <table className="table table-striped table-bordered mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add New Medicine Form */}
      <h2 className="text-success mt-4">Add New Medicine</h2>
      <div className="row mt-3">
        <div className="col-md-4">
          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="Name"
            value={newMedicine.name}
            onChange={handleNewMedicineChange}
          />
        </div>
        <div className="col-md-4">
          <input
            type="number"
            name="quantity"
            className="form-control"
            placeholder="Quantity"
            min="0"
            value={newMedicine.quantity}
            onChange={handleNewMedicineChange}
          />
        </div>
        <div className="col-md-4">
          <input
            type="number"
            name="price"
            className="form-control"
            placeholder="Price"
            step="0.01"
            min="0"
            value={newMedicine.price}
            onChange={handleNewMedicineChange}
          />
        </div>
      </div>
      <button
        className="btn btn-success w-100 mt-3"
        onClick={handleAddMedicine}
      >
        Add Medicine
      </button>
    </div>
  );
}

export default MedicalShop;