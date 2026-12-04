import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data';

const AddProduct = ({ onAdd }) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === '' || price === '' || stock === '') {
      setError('Vui lòng nhập đầy đủ thông tin');
      return;
    }
    onAdd({ name: name.trim(), category, price: Number(price), stock: Number(stock) });
    navigate('/products', { replace: true });
  };

  return (
    <div>
      <h2>Thêm sản phẩm</h2>
      <form onSubmit={handleSubmit} noValidate className="add-form">
        <label htmlFor="name">Tên sản phẩm</label>
        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} />

        <label htmlFor="category">Danh mục</label>
        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <label htmlFor="price">Giá</label>
        <input id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />

        <label htmlFor="stock">Số lượng tồn</label>
        <input id="stock" type="number" value={stock} onChange={(e) => setStock(e.target.value)} />

        <button type="submit">Thêm</button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default AddProduct;