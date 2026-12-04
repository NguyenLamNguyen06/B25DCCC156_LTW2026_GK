import ProductTable from '../components/ProductTable';

const ProductList = ({ products, onDelete, onChangeStock }) => (
  <div>
    <h2>Danh sách sản phẩm</h2>
    <ProductTable products={products} onDelete={onDelete} onChangeStock={onChangeStock} />
  </div>
);

export default ProductList;