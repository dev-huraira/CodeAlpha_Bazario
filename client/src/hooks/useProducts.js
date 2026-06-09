import { useState, useEffect, useCallback, useRef } from 'react';
import { getAllProducts } from '../api';

export const useProducts = (params = {}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
  });

  // Keep a ref to request count to avoid race conditions
  const requestCount = useRef(0);

  const fetchProducts = useCallback(async (currentParams) => {
    setLoading(true);
    setError(null);
    const runId = ++requestCount.current;
    try {
      const data = await getAllProducts(currentParams);
      if (runId !== requestCount.current) return;

      const mappedProducts = (data.products || []).map((product) => ({
        ...product,
        id: product.id || product._id,
        image: product.image || product.images?.[0] || 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80',
      }));

      setProducts(mappedProducts);
      setPagination({
        totalItems: data.count || 0,
        totalPages: data.pages || 1,
        currentPage: data.currentPage || 1,
      });
    } catch (err) {
      if (runId !== requestCount.current) return;
      setError(err.message || 'Failed to fetch products');
    } finally {
      if (runId === requestCount.current) {
        setLoading(false);
      }
    }
  }, []);

  const serializedParams = JSON.stringify(params);

  useEffect(() => {
    const parsedParams = JSON.parse(serializedParams);
    fetchProducts(parsedParams);
  }, [serializedParams, fetchProducts]);

  const refetch = useCallback(() => {
    const parsedParams = JSON.parse(serializedParams);
    fetchProducts(parsedParams);
  }, [serializedParams, fetchProducts]);

  return { products, loading, error, pagination, refetch };
};

export default useProducts;
