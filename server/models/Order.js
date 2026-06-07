import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required']
    },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: [true, 'Product is required']
        },
        name: {
          type: String,
          required: [true, 'Product name snapshot is required']
        },
        image: {
          type: String,
          required: [true, 'Product image snapshot is required']
        },
        price: {
          type: Number,
          required: [true, 'Product price snapshot is required']
        },
        originalPrice: {
          type: Number,
          required: [true, 'Original price snapshot is required']
        },
        quantity: {
          type: Number,
          required: [true, 'Quantity is required'],
          min: [1, 'Quantity must be at least 1']
        },
        category: {
          type: String
        }
      }
    ],
    shippingAddress: {
      fullName: {
        type: String,
        required: [true, 'Full name is required']
      },
      phone: {
        type: String,
        required: [true, 'Phone number is required']
      },
      addressLine1: {
        type: String,
        required: [true, 'Address line 1 is required']
      },
      addressLine2: {
        type: String
      },
      city: {
        type: String,
        required: [true, 'City is required']
      },
      state: {
        type: String,
        required: [true, 'State is required']
      },
      zipCode: {
        type: String,
        required: [true, 'Zip code is required']
      },
      country: {
        type: String,
        required: [true, 'Country is required'],
        default: 'Pakistan'
      }
    },
    paymentMethod: {
      type: String,
      enum: ['cod', 'card', 'paypal'],
      default: 'cod'
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending'
    },
    orderStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending'
    },
    statusHistory: [
      {
        status: {
          type: String,
          required: true
        },
        timestamp: {
          type: Date,
          default: Date.now
        },
        note: {
          type: String
        }
      }
    ],
    pricing: {
      subtotal: {
        type: Number,
        required: [true, 'Subtotal is required']
      },
      shipping: {
        type: Number,
        default: 0
      },
      tax: {
        type: Number,
        default: 0
      },
      discount: {
        type: Number,
        default: 0
      },
      couponCode: {
        type: String
      },
      total: {
        type: Number,
        required: [true, 'Total is required']
      }
    },
    notes: {
      type: String
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Pre-save hook: auto-generate orderNumber if not set
orderSchema.pre('save', function (next) {
  if (!this.orderNumber) {
    const timestamp = Math.floor(Date.now() / 1000);
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    this.orderNumber = `BAZ-${timestamp}-${randomDigits}`;
  }
  next();
});

const Order = mongoose.model('Order', orderSchema);

export default Order;
