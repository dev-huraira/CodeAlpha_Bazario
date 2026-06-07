import React from 'react';

const statusConfig = {
  pending:    { bg: 'bg-yellow-50',  text: 'text-yellow-600',  border: 'border-yellow-200', label: 'Pending',     icon: '⏳' },
  confirmed:  { bg: 'bg-blue-50',    text: 'text-blue-600',    border: 'border-blue-200',   label: 'Confirmed',   icon: '✓'  },
  processing: { bg: 'bg-purple-50',  text: 'text-purple-600',  border: 'border-purple-200', label: 'Processing',  icon: '⚙️' },
  shipped:    { bg: 'bg-cyan-50',    text: 'text-cyan-600',    border: 'border-cyan-200',   label: 'Shipped',     icon: '🚚' },
  delivered:  { bg: 'bg-green-50',   text: 'text-green-600',   border: 'border-green-200',  label: 'Delivered',   icon: '📦' },
  cancelled:  { bg: 'bg-red-50',     text: 'text-red-600',     border: 'border-red-200',    label: 'Cancelled',   icon: '✕'  },
};

const OrderStatusBadge = ({ status }) => {
  const config = statusConfig[status?.toLowerCase()] || {
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    border: 'border-gray-200',
    label: status || 'Unknown',
    icon: '❓'
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-[20px] text-[12px] font-medium border ${config.bg} ${config.text} ${config.border} select-none`}
    >
      <span>{config.icon}</span>
      <span>{config.label}</span>
    </span>
  );
};

export default OrderStatusBadge;
