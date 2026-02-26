import React, { useEffect, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { getProductById } from '../api/api';
import { addToCart } from '../store/cartSlice';
import Loading from '../components/Loading';

const ProductDetails = () => {
    const { id } = useParams();
    const history = useHistory();
    const dispatch = useDispatch();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await getProductById(id);
                setProduct(response.data);
            } catch (error) {
                console.error("Error fetching product:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <Loading message="Loading product details..." />;
    if (!product) return <div className="text-center mt-10">Product not found.</div>;

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            <button
                onClick={() => history.goBack()}
                className="mb-4 text-blue-500 hover:underline flex items-center"
            >
                ← Back to products
            </button>
            <div className="flex flex-col md:flex-row gap-8 bg-white p-6 rounded-lg shadow-md border">
                <div className="flex-1">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-auto object-contain max-h-96"
                    />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                    <div>
                        <span className="text-sm text-gray-500 uppercase tracking-widest">{product.category}</span>
                        <h1 className="text-3xl font-bold mt-2 mb-4 leading-tight">{product.title}</h1>
                        <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                    </div>
                    <div className="border-t pt-6">
                        <span className="text-4xl font-bold text-gray-900">${product.price?.toFixed(2)}</span>
                        <button
                            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
                            onClick={() => dispatch(addToCart(product))}
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
