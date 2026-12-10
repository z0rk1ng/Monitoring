import React, { useState, useEffect } from 'react';
import './App.css'; // Базовые стили

const API_URL = 'http://127.0.0.1:8000/api/software';

function App() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({ id: '', software_name: '', url: '', ip: '', port: '' });
  const [isEditing, setIsEditing] = useState(false);

  // Загрузка списка данных при старте
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error('Ошибка загрузки данных:', error);
    }
  };

  // Обработка отправки формы (Создание / Обновление)
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Превращаем строку "80, 443" в массив чисел [80, 443]
    const portsArray = formData.port
      .split(',')
      .map(p => parseInt(p.trim(), 10))
      .filter(p => !isNaN(p));

    const payload = {
      software_name: formData.software_name,
      url: formData.url,
      ip: formData.ip,
      port: portsArray
    };

    const method = isEditing ? 'PUT' : 'POST';
    const url = isEditing ? `${API_URL}/${formData.id}` : API_URL;

    try {
      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        resetForm();
        fetchItems();
      }
    } catch (error) {
      console.error('Ошибка при сохранении:', error);
    }
  };

  // Удаление записи
  const handleDelete = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить эту запись?')) {
      try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (response.ok) fetchItems();
      } catch (error) {
        console.error('Ошибка при удалении:', error);
      }
    }
  };

  // Подготовка данных для редактирования
  const handleEdit = (item) => {
    setFormData({
      id: item.id,
      software_name: item.software_name,
      url: item.url,
      ip: item.ip,
      port: item.port.join(', ') // массив в строку для инпута
    });
    setIsEditing(true);
  };

  const resetForm = () => {
    setFormData({ id: '', software_name: '', url: '', ip: '', port: '' });
    setIsEditing(false);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '30px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Управление ПО (FastAPI + React)</h1>

      {/* ФОРМА */}
      <h2>{isEditing ? 'Редактировать ПО' : 'Добавить новое ПО'}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', maxWidth: '400px', marginBottom: '30px' }}>
        <input 
          type="text" placeholder="Название ПО" required
          value={formData.software_name} 
          onChange={(e) => setFormData({ ...formData, software_name: e.target.value })} 
        />
        <input 
          type="text" placeholder="URL (http://...)" required
          value={formData.url} 
          onChange={(e) => setFormData({ ...formData, url: e.target.value })} 
        />
        <input 
          type="text" placeholder="IP адрес" required
          value={formData.ip} 
          onChange={(e) => setFormData({ ...formData, ip: e.target.value })} 
        />
        <input 
          type="text" placeholder="Порты (через запятую: 80, 443)" required
          value={formData.port} 
          onChange={(e) => setFormData({ ...formData, port: e.target.value })} 
        />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}>
          {isEditing ? 'Обновить' : 'Сохранить'}
        </button>
        {isEditing && (
          <button type="button" onClick={resetForm} style={{ padding: '10px', backgroundColor: '#6c757d', color: 'white', border: 'none', cursor: 'pointer' }}>
            Отмена
          </button>
        )}
      </form>

      {/* ТАБЛИЦА */}
      <h2>Список зарегистрированного ПО</h2>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>ID</th>
            <th>Название</th>
            <th>URL</th>
            <th>IP</th>
            <th>Порты</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td style={{ fontSize: '11px', color: 'gray' }}>{item.id}</td>
              <td><strong>{item.software_name}</strong></td>
              <td><a href={item.url} target="_blank" rel="noreferrer">{item.url}</a></td>
              <td>{item.ip}</td>
              <td>{item.port.join(', ')}</td>
              <td>
                <button onClick={() => handleEdit(item)} style={{ marginRight: '5px', backgroundColor: '#ffc107', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>Ред.</button>
                <button onClick={() => handleDelete(item.id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>Удалить</button>
              </td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center' }}>Данных пока нет</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
