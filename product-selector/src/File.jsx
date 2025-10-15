import React, { useState } from 'react';

const productList = [
  { name: 'Duster', price: 150, category: 'Stationery' },
  { name: 'Ironbox', price: 750, category: 'Electronics' },
  { name: 'Skybags', price: 540, category: 'Bags' },
];

function File() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleSelect = (item) => {
    setSelectedItem(item.name);
    setSelectedCategory(item.category);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Product Selector</h2>
      <p>Please select an item:</p>
      <ul>
        {productList.map((item) => (
          <li key={item.name}>
            <button onClick={() => handleSelect(item)}>
              {item.name}
            </button>
          </li>
        ))}
      </ul>

      {selectedItem && selectedCategory && (
        <div style={{ marginTop: '20px' }}>
          <p>Selected Item: {selectedItem}</p>
          <p>Category: {selectedCategory}</p>
        </div>
      )}
    </div>
  );
}

export default File;

