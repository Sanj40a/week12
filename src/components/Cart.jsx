import React, { useState } from "react";

function Cart() {
  const [itemName, setItemName] = useState([]);
   const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  // Handle input change for title
  function handleItemChange(event) {
    setItem(event.target.value);
  }
  function handleQuantityChange(event) {
    setQuantity(event.target.value);
  }

  // Handle input change for author
  function handlePriceChange(event) {
    setPrice(event.target.value);
  }

  // Add a new book to the list
  function addItem() {
    if (quantity.trim() !== "" && price.trim() !== "") {
      setItemName((b) => [...b, {item, quantity, price }]);
      setQuantity("");
      setPrice(""); // Clear the input fields
    }
  }

  // Delete a book from the list
  function deleteItem(index) {
    const updatedItem = itemName.filter((_, i) => i !== index);
    setItemName(updatedItem);
  }

  return (
    <div className="app-container">
      <h1>Cart Collection</h1>
      
      <div className="input-section">
        <input
          type="text"
          placeholder="Enter item name..."
          value={item}
          onChange={handleItemChange}
          className="input-field"
        />
          <input
          type="text"
          placeholder="Enter quantity..."
          value={quantity}
          onChange={handleQuantityChange}
          className="input-field"
        />
        <input
          type="text"
          placeholder="Enter price..."
          value={price}
          onChange={handlePriceChange}
          className="input-field"
        />
        <button onClick={addItem} className="add-button">
          Add Item
        </button>
      </div>

      <div className="books-section">
        <h2>Your Cart ({itemName.length})</h2>
        {itemName.length === 0 ? (
          <p className="empty-message">No items yet. Add one to get started!</p>
        ) : (
          <ol className="books-list">
            {itemName.map((items, index) => (
              <li key={index} className="book-item">
                <div className="book-info">
                  <span className="book-title">{items.item}</span>
                  <span className="book-title">{items.quantity}</span>
                  <span className="book-author">$ {items.price}</span>
                </div>
                <button
                  onClick={() => deleteItem(index)}
                  className="delete-button"
                >
                  Delete
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    
    </div>
  );
}

export default Cart;