import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { OrderRecord } from '../types';
import { formatINR, formatSizeLabel } from '../utils/format';
import EditorialImage from '../components/EditorialImage';

interface FormErrors {
  customerName?: string;
  email?: string;
  mobile?: string;
  address?: string;
  city?: string;
  state?: string;
  pinCode?: string;
}

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

export default function CheckoutPage() {
  const { items, subtotal, discount, shipping, total, promoCode, clearCart } = useCart();
  const { user, recordOrder } = useAuth();

  const [form, setForm] = useState({
    customerName: user?.fullName || '',
    email: user?.email || '',
    mobile: '',
    address: '',
    city: '',
    state: 'Maharashtra',
    pinCode: '',
    paymentMethod: 'Demo Card / UPI Simulation',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      next.customerName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim().replace(/\s+/g, ''))) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!form.address.trim() || form.address.trim().length < 8) {
      next.address = 'Please enter your complete street address.';
    }
    if (!form.city.trim()) {
      next.city = 'Please enter your city.';
    }
    if (!form.state.trim()) {
      next.state = 'Please select your state.';
    }
    if (!/^\d{6}$/.test(form.pinCode.trim())) {
      next.pinCode = 'Enter a valid 6-digit PIN code.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderNum = `ELR-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: OrderRecord = {
      orderNumber: orderNum,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      customerName: form.customerName.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state,
      pinCode: form.pinCode.trim(),
      paymentMethod: form.paymentMethod,
      items: items.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        size: i.size,
        color: i.color,
        quantity: i.quantity,
        price: i.product.price,
        imageSrc: i.product.images[0].src,
      })),
      subtotal,
      discount,
      shipping,
      total,
    };

    recordOrder(record);
    setConfirmedOrder(record);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Order Confirmation Receipt
  if (confirmedOrder) {
    return (
      <div className="bg-[#F8F5F0] min-h-[80vh] py-14 lg:py-20 px-5 sm:px-8">
        <div className="max-w-2xl mx-auto bg-white border border-[#E4DDD2] p-8 sm:p-12 animate-fade-slide-up">
          <div className="text-center pb-8 border-b border-[#EAE3D8]">
            <CheckCircle2 className="w-11 h-11 text-[#B08D57] mx-auto mb-4" strokeWidth={1.4} />
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#8F6F3E] mb-2">
              Demo Order Confirmed
            </p>
            <h1 className="font-serif-display text-3xl sm:text-4xl text-[#171717]">
              Thank You, {confirmedOrder.customerName.split(' ')[0]}
            </h1>
            <p className="mt-3 text-sm text-[#554E46] leading-relaxed">
              Your demonstration checkout has succeeded. Please note this is a frontend showcase —
              no real order has been placed and no payment was charged.
            </p>
            <div className="mt-6 inline-block bg-[#F8F5F0] border border-[#D8C8B5] px-5 py-2.5 text-xs tracking-[0.1em] uppercase text-[#171717] tabular-nums">
              Demo Order Number: <strong>{confirmedOrder.orderNumber}</strong>
            </div>
          </div>

          <div className="py-6 border-b border-[#EAE3D8] grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-xs tracking-[0.1em] uppercase text-[#8E867C] mb-1.5">
                Delivery Details (Demo)
              </p>
              <p className="font-medium text-[#171717]">{confirmedOrder.customerName}</p>
              <p className="text-[#554E46] mt-0.5">{confirmedOrder.address}</p>
              <p className="text-[#554E46]">
                {confirmedOrder.city}, {confirmedOrder.state} — {confirmedOrder.pinCode}
              </p>
              <p className="text-[#554E46] mt-1 tabular-nums">{confirmedOrder.mobile}</p>
              <p className="text-[#554E46]">{confirmedOrder.email}</p>
            </div>
            <div>
              <p className="text-xs tracking-[0.1em] uppercase text-[#8E867C] mb-1.5">
                Receipt Meta
              </p>
              <p className="text-[#554E46]">
                Date: <span className="text-[#171717]">{confirmedOrder.date}</span>
              </p>
              <p className="text-[#554E46] mt-1">
                Mode: <span className="text-[#171717]">{confirmedOrder.paymentMethod}</span>
              </p>
            </div>
          </div>

          <div className="py-6 border-b border-[#EAE3D8] space-y-3">
            {confirmedOrder.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between gap-4 text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.imageSrc}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-14 object-cover bg-[#EFE9E0] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[#171717] truncate">{item.name}</p>
                    <p className="text-xs text-[#665F57]">
                      {formatSizeLabel(item.size)} · {item.color} · Qty {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="tabular-nums text-[#171717] font-medium shrink-0">
                  {formatINR(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="py-6 space-y-2 text-sm tabular-nums">
            <div className="flex justify-between text-[#554E46]">
              <span>Subtotal</span>
              <span className="text-[#171717]">{formatINR(confirmedOrder.subtotal)}</span>
            </div>
            {confirmedOrder.discount > 0 && (
              <div className="flex justify-between text-[#8F6F3E]">
                <span>Demo Discount</span>
                <span>−{formatINR(confirmedOrder.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#554E46]">
              <span>Shipping</span>
              <span className="text-[#171717]">
                {confirmedOrder.shipping === 0 ? 'Complimentary' : formatINR(confirmedOrder.shipping)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#EAE3D8] flex justify-between text-base font-medium text-[#171717]">
              <span>Total Amount (Demo)</span>
              <span>{formatINR(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <Link
              to="/shop"
              className="flex-1 h-12 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.12em] uppercase font-medium flex items-center justify-center gap-2 transition-colors"
            >
              Continue Exploring
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/"
              className="flex-1 h-12 border border-[#D8C8B5] hover:border-[#171717] text-[#171717] text-xs tracking-[0.12em] uppercase flex items-center justify-center transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-[#F8F5F0] min-h-[70vh] flex flex-col items-center justify-center px-6 py-20 text-center">
        <ShoppingBag className="w-11 h-11 text-[#B08D57] mb-4" strokeWidth={1.2} />
        <h1 className="font-serif-display text-4xl text-[#171717]">No Items to Check Out</h1>
        <p className="mt-2 text-sm text-[#665F57] max-w-md">
          Add pieces to your shopping bag before proceeding to our demo checkout.
        </p>
        <Link
          to="/shop"
          className="mt-7 h-11 px-8 bg-[#171717] text-[#F8F5F0] text-xs tracking-[0.12em] uppercase inline-flex items-center"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F5F0] min-h-[80vh] py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="pb-8 border-b border-[#E4DDD2]">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
            Frontend Demonstration
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl text-[#171717]">
            Demo Checkout
          </h1>
        </div>

        {/* Clear demo disclosure */}
        <div className="mt-6 bg-[#F2EDE6] border border-[#D8C8B5] px-4 py-3 flex items-start gap-3 text-xs text-[#4E4740]">
          <Info className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" strokeWidth={1.6} />
          <p className="leading-relaxed">
            <strong>Frontend Demo Only:</strong> Placing an order here generates a simulated
            confirmation receipt locally in your browser. No real payments are collected and no
            actual shipment is initiated.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left: Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-[#E4DDD2] p-6 sm:p-8 space-y-5">
              <h2 className="font-serif-display text-2xl text-[#171717] pb-3 border-b border-[#EAE3D8]">
                Contact &amp; Shipping Details
              </h2>

              <div>
                <label htmlFor="customerName" className="block text-xs text-[#554E46] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="customerName"
                  name="customerName"
                  type="text"
                  value={form.customerName}
                  onChange={handleChange}
                  placeholder="e.g. Ananya Deshmukh"
                  className={`w-full h-11 px-3.5 bg-[#F8F5F0] border text-sm text-[#171717] focus:outline-none focus:border-[#171717] ${
                    errors.customerName ? 'border-[#C48282]' : 'border-[#D8C8B5]'
                  }`}
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-[#9C2F2F]">{errors.customerName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-xs text-[#554E46] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full h-11 px-3.5 bg-[#F8F5F0] border text-sm text-[#171717] focus:outline-none focus:border-[#171717] ${
                      errors.email ? 'border-[#C48282]' : 'border-[#D8C8B5]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#9C2F2F]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="mobile" className="block text-xs text-[#554E46] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className={`w-full h-11 px-3.5 bg-[#F8F5F0] border text-sm text-[#171717] tabular-nums focus:outline-none focus:border-[#171717] ${
                      errors.mobile ? 'border-[#C48282]' : 'border-[#D8C8B5]'
                    }`}
                  />
                  {errors.mobile && (
                    <p className="mt-1 text-xs text-[#9C2F2F]">{errors.mobile}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="address" className="block text-xs text-[#554E46] mb-1.5">
                  Delivery Address *
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House / Flat no., Building, Street, Landmark"
                  className={`w-full px-3.5 py-2.5 bg-[#F8F5F0] border text-sm text-[#171717] focus:outline-none focus:border-[#171717] ${
                    errors.address ? 'border-[#C48282]' : 'border-[#D8C8B5]'
                  }`}
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-[#9C2F2F]">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="city" className="block text-xs text-[#554E46] mb-1.5">
                    City *
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Mumbai"
                    className={`w-full h-11 px-3.5 bg-[#F8F5F0] border text-sm text-[#171717] focus:outline-none focus:border-[#171717] ${
                      errors.city ? 'border-[#C48282]' : 'border-[#D8C8B5]'
                    }`}
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs text-[#9C2F2F]">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="state" className="block text-xs text-[#554E46] mb-1.5">
                    State *
                  </label>
                  <select
                    id="state"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    className="w-full h-11 px-3 bg-[#F8F5F0] border border-[#D8C8B5] text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="pinCode" className="block text-xs text-[#554E46] mb-1.5">
                    PIN Code *
                  </label>
                  <input
                    id="pinCode"
                    name="pinCode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={form.pinCode}
                    onChange={handleChange}
                    placeholder="400001"
                    className={`w-full h-11 px-3.5 bg-[#F8F5F0] border text-sm text-[#171717] tabular-nums focus:outline-none focus:border-[#171717] ${
                      errors.pinCode ? 'border-[#C48282]' : 'border-[#D8C8B5]'
                    }`}
                  />
                  {errors.pinCode && (
                    <p className="mt-1 text-xs text-[#9C2F2F]">{errors.pinCode}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Demo Choice */}
            <div className="bg-white border border-[#E4DDD2] p-6 sm:p-8 space-y-4">
              <h2 className="font-serif-display text-2xl text-[#171717] pb-3 border-b border-[#EAE3D8]">
                Payment Mode (Simulated)
              </h2>
              <div className="space-y-2.5 text-sm">
                {[
                  'Demo Card / UPI Simulation',
                  'Cash on Delivery (Demo Preview)',
                  'Net Banking (Demo Preview)',
                ].map((option) => (
                  <label
                    key={option}
                    className={`flex items-center gap-3 p-3.5 border cursor-pointer transition-colors ${
                      form.paymentMethod === option
                        ? 'border-[#171717] bg-[#F8F5F0]'
                        : 'border-[#E4DDD2] hover:border-[#D8C8B5]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={option}
                      checked={form.paymentMethod === option}
                      onChange={handleChange}
                      className="accent-[#171717]"
                    />
                    <span className="text-[#171717]">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 bg-white border border-[#E4DDD2] p-6 sm:p-8 lg:sticky lg:top-24">
            <h2 className="font-serif-display text-2xl text-[#171717] pb-4 border-b border-[#EAE3D8]">
              Order Summary
            </h2>

            <ul className="divide-y divide-[#EAE3D8] max-h-[340px] overflow-y-auto pr-1">
              {items.map((item) => (
                <li key={item.key} className="py-4 flex gap-3.5">
                  <div className="w-16 h-20 shrink-0 bg-[#EFE9E0]">
                    <EditorialImage
                      src={item.product.images[0].src}
                      alt={item.product.name}
                      objectPosition={item.product.images[0].objectPosition}
                      filter={item.product.images[0].filter}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#171717] truncate">{item.product.name}</p>
                    <p className="text-xs text-[#665F57] mt-0.5">
                      {formatSizeLabel(item.size)} · {item.color} · Qty {item.quantity}
                    </p>
                    <p className="text-sm font-medium text-[#171717] tabular-nums mt-1.5">
                      {formatINR(item.product.price * item.quantity)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-4 border-t border-[#EAE3D8] space-y-2.5 text-sm tabular-nums">
              <div className="flex justify-between text-[#554E46]">
                <span>Subtotal</span>
                <span className="text-[#171717]">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#8F6F3E]">
                  <span>Discount ({promoCode})</span>
                  <span>−{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#554E46]">
                <span>Shipping</span>
                <span className="text-[#171717]">
                  {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                </span>
              </div>
              <div className="pt-3 border-t border-[#EAE3D8] flex justify-between text-base font-medium text-[#171717]">
                <span>Total Amount</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full h-12 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.14em] uppercase font-medium transition-colors"
            >
              Place Demo Order
            </button>

            <p className="mt-3 text-[11px] text-[#665F57] text-center">
              By placing this demo order, no real purchase or billing occurs.
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
}
