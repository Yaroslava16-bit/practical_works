import React from 'react';

const ItemList = ({ items, onEdit, onDelete, onToggle }) => {
  if (items.length === 0) return <p>Список пуст</p>;

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {items.map(item => (
        <li key={item.id} style={{ 
          border: '1px solid #ddd', 
          padding: '15px', 
          marginBottom: '10px', 
          borderRadius: '8px',
          background: item.completed ? '#e8f5e9' : '#fff' 
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4 style={{ margin: 0, textDecoration: item.completed ? 'line-through' : 'none' }}>
                <input 
                  type="checkbox" 
                  checked={item.completed} 
                  onChange={() => onToggle(item)} 
                  style={{ marginRight: '10px' }}
                />
                {item.title}
              </h4>
              <p style={{ margin: '5px 0 0 0', color: '#666' }}>{item.description}</p>
            </div>
            <div>
              <button onClick={() => onEdit(item)} style={{ marginRight: '5px', padding: '5px 10px' }}>Ред.</button>
              <button onClick={() => onDelete(item.id)} style={{ padding: '5px 10px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px' }}>Удалить</button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ItemList;
