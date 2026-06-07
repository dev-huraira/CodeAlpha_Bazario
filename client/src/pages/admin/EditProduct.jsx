import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from './ProductForm';
import { getProductById, updateProduct } from '../../api';
import { useToast } from '../../context/ToastContext';
import LoadingSpinner from '../../components/LoadingSpinner';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [saveError, setSaveError] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      setFetchError('');
      // Query with includeInactive: 'true' to allow editing soft-deleted products
      const res = await getProductById(id, { includeInactive: 'true' });
      if (res.success && res.product) {
        setProductData(res.product);
      } else {
        setFetchError('Product not found.');
      }
    } catch (err) {
      console.error(err);
      setFetchError(err.response?.data?.message || 'Error loading product details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchProductDetails();
    }
  }, [id]);

  const handleUpdateProduct = async (formData) => {
    try {
      setSaveError(null);
      setSaving(true);
      const res = await updateProduct(id, formData);
      if (res.success) {
        showToast('Product updated!', 'success');
        navigate('/admin/products');
      } else {
        setSaveError(res.message || 'Failed to update product.');
      }
    } catch (err) {
      console.error(err);
      if (err.response?.data?.errors) {
        setSaveError(err.response.data.errors);
      } else {
        setSaveError(err.response?.data?.message || 'Error occurred while saving product.');
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner />
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="bg-red-50 border border-red-200 text-danger p-5 rounded-lg max-w-[800px] mx-auto space-y-3">
        <h3 className="font-bold text-subtitle">Error Loading Product</h3>
        <p className="text-body-sm">{fetchError}</p>
        <button
          onClick={() => navigate('/admin/products')}
          className="bg-danger text-white px-4 py-2 rounded text-body-sm hover:opacity-90 font-semibold transition-all"
        >
          Back to Products List
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumbs / Page title */}
      <div>
        <h1 className="text-page font-bold text-textPrimary">Edit Product</h1>
        <p className="text-textSecondary text-body-sm">
          Modify details for product ID: <span className="font-mono bg-gray-100 px-1 rounded">{id}</span>
        </p>
      </div>

      <ProductForm
        title="Edit Product Details"
        initialValues={productData}
        onSubmit={handleUpdateProduct}
        submitText="Update Product"
        errorMessage={saveError}
        loading={saving}
      />
    </div>
  );
};

export default EditProduct;
