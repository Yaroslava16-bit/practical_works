import React, { useState, useEffect } from 'react';

const ItemForm = ({ onSubmit, currentItem, clearSelection }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // Если выбрали элемент для редактирования, заполняем форму
  useEffect(() => {
    if (currentItem) {
      setTitle(currentItem.title);
      setDescription(currentItem.description);
    } else {
      setTitle('');
      setDescription('');
    }
  }, [currentItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert('Введите название задачи');
    
    onSubmit({ title, description });
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>{currentItem ? 'Редактировать задачу' : 'Добавить задачу'}</h3>
      <div style={{ marginBottom: '10px' }}>
        <input 
          type="text" 
          placeholder="Название" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          style={{ width: '100%', padding: '8px', marginBottom: '5px' }}
        />
        <input 
          type="text" 
          placeholder="Описание" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          style={{ width: '100%', padding: '8px' }}
        />
      </div>
      <button type="submit" style={{ padding: '8px 15px', background: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        {currentItem ? 'Сохранить' : 'Добавить'}
      </button>
      {currentItem && (
        <button type="button" onClick={clearSelection} style={{ marginLeft: '10px', padding: '8px 15px' }}>
          Отмена
        </button>
      )}
    </form>
  );
};

export default ItemForm;
