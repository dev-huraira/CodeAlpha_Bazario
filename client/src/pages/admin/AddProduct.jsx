import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from './ProductForm';
import { createProduct } from '../../api';
import { useToast } from '../../context/ToastContext';

const AddProduct = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleCreateProduct = async (formData) => {
    try {
      setError(null);
      setSaving(true);
      const res = await createProduct(formData);
      if (res.success) {
        showToast('Product added successfully!', 'success');
        navigate('/admin/products');
      } else {
        setError(res.message || 'Failed to create product.');
      }
    } catch (err) {
      console.error(err);
      if (err.response?.data?.errors) {
        setError(err.response.data.errors);
      } else {
        setError(err.response?.data?.message || 'Error occurred while saving product.');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumbs / Page title */}
      <div>
        <h1 className="text-page font-bold text-textPrimary">Add New Product</h1>
        <p className="text-textSecondary text-body-sm">Create a new item in your inventory catalog.</p>
      </div>

      <ProductForm
        title="Add New Product Details"
        onSubmit={handleCreateProduct}
        submitText="Save Product"
        errorMessage={error}
        loading={saving}
      />
    </div>
  );
};

export default AddProduct;
