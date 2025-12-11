import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const products = [
        { id: 1, name: 'Laptop', price: 12000000, category: 'Electronics', description: 'High-performance laptop with 16GB RAM and 512GB SSD' },
        { id: 2, name: 'Smartphone', price: 5000000, category: 'Electronics', description: 'Latest smartphone with 128GB storage and triple camera' },
        { id: 3, name: 'Headphones', price: 800000, category: 'Electronics', description: 'Wireless headphones with noise cancellation' },
        { id: 4, name: 'Book', price: 150000, category: 'Education', description: 'Best-selling programming book for beginners' },
        { id: 5, name: 'Desk Lamp', price: 300000, category: 'Home', description: 'LED desk lamp with adjustable brightness' },
    ];

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="page not-found-page">
                <div className="not-found-content">
                    <h1>404</h1>
                    <h2>Product Not Found</h2>
                    <p>The product you're looking for doesn't exist.</p>
                    <div className="action-buttons">
                        <Link to="/products" className="btn btn-primary">
                            Back to Products
                        </Link>
                        <Link to="/" className="btn btn-secondary">
                            Go to Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page product-detail-page">
            <h1>🛒 Product Details</h1>
            
            <div className="product-detail">
                <h2>{product.name}</h2>
                <div className="product-info">
                    <p><strong>Price:</strong> Rp {product.price.toLocaleString('id-ID')}</p>
                    <p><strong>Category:</strong> {product.category}</p>
                    <p><strong>Description:</strong> {product.description}</p>
                    <p><strong>Product ID:</strong> {product.id}</p>
                </div>
                
                <div className="product-actions">
                    <button 
                        onClick={() => navigate(-1)} 
                        className="btn btn-secondary"
                    >
                        Back
                    </button>
                    <Link to="/products" className="btn btn-primary">
                        View All Products
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;