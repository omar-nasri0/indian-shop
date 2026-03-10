import StarsRating from '../Rating/rating';

const Product = ({ product }) => {
  return (
    <div className="product-section-1">
    {
      product.map((product , i)=>
        <div className="card" key={i}>
          <div className="card-image">
      <img src={product.imgUrl} alt={product.name} />
      <div className="card-category">{product.category}</div>
    </div>
    <div className="card-content">
      <h3 className="product-name">{product.title}</h3>
      <StarsRating storageKey={`productRating_${product.id}`}/> 
      <p className="price">{product.price}</p>
    </div>
        </div>
      )
    }
  </div>
  );
};

export default Product;
