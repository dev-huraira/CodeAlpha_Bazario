import { useState, useEffect } from 'react';
import { getProductById } from '../api';

export const useProduct = (id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    let isMounted = true;
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProductById(id);
        if (!isMounted) return;

        if (data.product) {
          const mappedProduct = {
            ...data.product,
            id: data.product.id || data.product._id,
            image: data.product.image || data.product.images?.[0] || 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80',
          };
          setProduct(mappedProduct);
        } else {
          setProduct(null);
        }
      } catch (err) {
        if (!isMounted) return;
        setError(err.message || 'Failed to fetch product');
        setProduct(null);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  return { product, loading, error };
};

export default useProduct;
