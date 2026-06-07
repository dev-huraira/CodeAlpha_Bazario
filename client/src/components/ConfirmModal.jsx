import React, { useEffect } from 'react';

const ConfirmModal = ({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  confirmColor = 'bg-danger',
  onConfirm,
  onCancel
}) => {
  // Disable body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fadeIn">
      {/* Modal card */}
      <div className="bg-white rounded-[12px] p-6 max-w-[400px] w-full shadow-xl transform scale-100 transition-all select-none">
        {/* Title */}
        <h3 className="text-[18px] font-bold text-textPrimary">
          {title}
        </h3>
        
        {/* Message */}
        <p className="text-[14px] text-textSecondary mt-2 leading-relaxed">
          {message}
        </p>

        {/* Buttons row */}
        <div className="flex items-center justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-borderCustom rounded-lg text-textSecondary hover:bg-gray-50 hover:text-textPrimary text-[14px] font-semibold transition-colors focus:outline-none"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 text-white rounded-lg text-[14px] font-semibold transition-all hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-offset-2 ${confirmColor}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
