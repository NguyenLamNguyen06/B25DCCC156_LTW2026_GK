import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import FilterBar from '../components/FilterBar';
import ProductTable from '../components/ProductTable';

const ProductList = ({ products, onDelete, onChangeStock }) => {
  const { state } = useLocation();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState(state?.message ?? '');

  const handleQueryShift = (e) => setQuery(e.target.value);
  const handleCategoryChange = (e) => setCategory(e.target.value);

  useEffect(() => {
    setMessage(state?.message ?? '');
  }, [state]);

  useEffect(() => {
    if (!message) return;
    const id = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(id);
  }, [message]);

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) &&
      (category === '' || p.category === category)
  );

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      {message && (
        <div className="notice">
          <span>{message}</span>
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}
      <FilterBar
        query={query}
        category={category}
        onQueryChange={handleQueryShift}
        onCategoryChange={handleCategoryChange}
      />
      <p>Tìm thấy {filtered.length} sản phẩm</p>
      <ProductTable products={filtered} onDelete={onDelete} onChangeStock={onChangeStock} />
    </div>
  );
};

export default ProductList;