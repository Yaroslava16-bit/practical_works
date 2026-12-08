import React, { useState, useEffect } from 'react';
import { api } from './api';
import ItemList from './components/ItemList';
import ItemForm from './components/ItemForm';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentItem, setCurrentItem] = useState(null);

  // Загрузка данных при монтировании
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getItems();
      setItems(response.data);
    } catch (err) {
      setError('Не удалось загрузить данные. Проверьте, запущен ли сервер.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (itemData) => {
    try {
      setLoading(true);
      if (currentItem) {
        // Обновление (PUT)
        const response = await api.updateItem(currentItem.id, { ...itemData, completed: currentItem.completed });
        setItems(items.map(i => i.id === currentItem.id ? response.data : i));
        setCurrentItem(null);
      } else {
        // Создание (POST)
        const response = await api.createItem(itemData);
        setItems([...items, response.data]);
      }
    } catch (err) {
      setError('Ошибка при сохранении');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить задачу?')) return;
    
    // Оптимистичное обновление (сначала удаляем из UI, потом шлем запрос)
    const previousItems = items;
    setItems(items.filter(item => item.id !== id));

    try {
      await api.deleteItem(id);
    } catch (err) {
      setError('Ошибка при удалении');
      setItems(previousItems); // Откат при ошибке
    }
  };

  const handleToggle = async (item) => {
    try {
      const response = await api.updateItem(item.id, { ...item, completed: !item.completed });
      setItems(items.map(i => i.id === item.id ? response.data : i));
    } catch (err) {
      setError('Ошибка при обновлении статуса');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Менеджер задач</h1>
      
      {error && <div style={{ background: '#f8d7da', color: '#721c24', padding: '10px', borderRadius: '5px', marginBottom: '15px' }}>{error}</div>}
      {loading && <div style={{ color: '#3498db', marginBottom: '15px' }}>Загрузка...</div>}

      <ItemForm onSubmit={handleCreate} currentItem={currentItem} clearSelection={() => setCurrentItem(null)} />
      <ItemList items={items} onEdit={setCurrentItem} onDelete={handleDelete} onToggle={handleToggle} />
    </div>
  );
}

export default App;
