import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InvoiceItems from '../components/InvoiceItems';

function InvoiceForm() {
  const navigate = useNavigate();

  // Company Information State
  const [companyInfo, setCompanyInfo] = useState({
    name: '',
    address: '',
    mobile: '',
    email: '',
    website: ''
  });

  // Logo State
  const [companyLogo, setCompanyLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  
  // Company Name Image State
  const [companyNameImage, setCompanyNameImage] = useState(null);
  const [companyNamePreview, setCompanyNamePreview] = useState(null);

  // Invoice Metadata State
  const [invoiceInfo, setInvoiceInfo] = useState({
    invoiceNo: '',
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  });

  // Client Information State
  const [clientInfo, setClientInfo] = useState({
    name: '',
    company: '',
    phone: '',
    address: ''
  });

  // Bank Information State
  const [bankInfo, setBankInfo] = useState({
    bankName: '',
    accountName: '',
    accountNo: '',
    branch: ''
  });

  // Invoice Items State
  const [items, setItems] = useState([
    { id: 1, description: '', quantity: 1, unitPrice: 0 }
  ]);

  // Payment Schedule State
  const [usePaymentSchedule, setUsePaymentSchedule] = useState(false);
  const [paymentSchedule, setPaymentSchedule] = useState([
    { name: 'ADVANCE PAYMENT', percentage: 30, isPaid: false },
    { name: 'MID DEVELOPMENT', percentage: 30, isPaid: false },
    { name: 'FINAL PAYMENT', percentage: 40, isPaid: false }
  ]);

  // Notes State
  const [notes, setNotes] = useState('');

  // Handle logo upload
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64String = event.target.result;
        setCompanyLogo(base64String);
        setLogoPreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove logo
  const removeLogo = () => {
    setCompanyLogo(null);
    setLogoPreview(null);
  };

  // Handle company name image upload
  const handleCompanyNameImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64String = event.target.result;
        setCompanyNameImage(base64String);
        setCompanyNamePreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove company name image
  const removeCompanyNameImage = () => {
    setCompanyNameImage(null);
    setCompanyNamePreview(null);
  };

  // Calculate totals
  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => {
      return sum + (item.quantity * item.unitPrice);
    }, 0);

    const schedule = usePaymentSchedule
      ? paymentSchedule.map(p => ({
          name: p.name,
          percentage: p.percentage,
          amount: subtotal * (p.percentage / 100),
          isPaid: p.isPaid
        }))
      : [];

    // Calculate amount due (sum of all unpaid payments)
    const amountDueNow = usePaymentSchedule && schedule.length > 0
      ? schedule.filter(s => !s.isPaid).reduce((sum, s) => sum + s.amount, 0)
      : subtotal;

    // Calculate total paid
    const totalPaid = usePaymentSchedule && schedule.length > 0
      ? schedule.filter(s => s.isPaid).reduce((sum, s) => sum + s.amount, 0)
      : 0;

    return {
      subtotal,
      schedule,
      amountDueNow,
      totalPaid,
      total: subtotal
    };
  };

  const totals = calculateTotals();

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', {
      maximumFractionDigits: 0
    }).format(amount) + ' BDT';
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate required fields
    if (!clientInfo.name) {
      alert('Please fill in client name');
      return;
    }

    if (items.length === 0 || items.some(item => !item.description)) {
      alert('Please add at least one item with a description');
      return;
    }

    // Prepare invoice data
    const invoiceData = {
      companyInfo,
      companyLogo,
      companyNameImage,
      invoiceInfo,
      clientInfo,
      bankInfo,
      items: items.map(item => ({
        description: item.description,
        quantity: parseFloat(item.quantity) || 0,
        unitPrice: parseFloat(item.unitPrice) || 0
      })),
      usePaymentSchedule,
      paymentSchedule: usePaymentSchedule ? paymentSchedule : [],
      notes
    };

    // Navigate to preview with invoice data
    navigate('/preview', { state: { invoiceData } });
  };

  return (
    <div className="min-h-screen py-4 sm:py-8 lg:py-12 px-3 sm:px-4 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
            Invoice Generator
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Create professional invoices in seconds
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8">
          {/* Company Information */}
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-2 sm:mr-3 text-xs sm:text-sm">1</span>
              Company Information
            </h2>
            
            {/* Logo Upload */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Company Logo (Optional)
              </label>
              {logoPreview ? (
                <div className="flex items-start gap-4">
                  <img 
                    src={logoPreview} 
                    alt="Company Logo Preview" 
                    className="w-24 h-24 object-contain border-2 border-gray-300 rounded-lg bg-white p-2"
                  />
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={removeLogo}
                      className="px-4 py-2 min-h-[44px] bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition"
                    >
                      Remove Logo
                    </button>
                    <label className="px-4 py-2 min-h-[44px] bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition cursor-pointer text-center flex items-center justify-center">
                      Change Logo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg className="w-10 h-10 mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="text-sm text-gray-500">Click to upload company logo</p>
                    <p className="text-xs text-gray-400 mt-1">PNG, JPG, GIF up to 10MB</p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Company Name Image Upload */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Company Name Image (Optional)
              </label>
              <p className="text-xs text-gray-500 mb-3">Upload a stylized company name image instead of plain text</p>
              {companyNamePreview ? (
                <div className="flex items-start gap-4">
                  <img 
                    src={companyNamePreview} 
                    alt="Company Name Preview" 
                    className="h-16 object-contain border-2 border-gray-300 rounded-lg bg-white p-2"
                    style={{ maxWidth: '300px' }}
                  />
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={removeCompanyNameImage}
                      className="px-4 py-2 min-h-[44px] bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition"
                    >
                      Remove Image
                    </button>
                    <label className="px-4 py-2 min-h-[44px] bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition cursor-pointer text-center flex items-center justify-center">
                      Change Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCompanyNameImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg className="w-8 h-8 mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="text-sm text-gray-500">Click to upload company name image</p>
                    <p className="text-xs text-gray-400 mt-1">PNG, JPG, GIF (transparent background recommended)</p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCompanyNameImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={companyInfo.name}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, name: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="ACME Corporation"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                  Mobile <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={companyInfo.mobile}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, mobile: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="+1 234 567 8900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                  Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={companyInfo.address}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, address: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="123 Business St, New York, NY 10001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={companyInfo.email}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, email: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="contact@acmecorp.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                  Website
                </label>
                <input
                  type="url"
                  value={companyInfo.website}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, website: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="https://www.acmecorp.com"
                />
              </div>
            </div>
          </div>

          {/* Invoice Information */}
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-2 sm:mr-3 text-xs sm:text-sm">2</span>
              Invoice Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Invoice No. <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={invoiceInfo.invoiceNo}
                  onChange={(e) => setInvoiceInfo({ ...invoiceInfo, invoiceNo: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="INV-001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={invoiceInfo.date}
                  onChange={(e) => setInvoiceInfo({ ...invoiceInfo, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={invoiceInfo.dueDate}
                  onChange={(e) => setInvoiceInfo({ ...invoiceInfo, dueDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Client Information */}
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-2 sm:mr-3 text-xs sm:text-sm">3</span>
              Issued To (Client Information)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Client Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={clientInfo.name}
                  onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  value={clientInfo.company}
                  onChange={(e) => setClientInfo({ ...clientInfo, company: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Doe Enterprises Inc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={clientInfo.phone}
                  onChange={(e) => setClientInfo({ ...clientInfo, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+1 234 567 8900"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={clientInfo.address}
                  onChange={(e) => setClientInfo({ ...clientInfo, address: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="456 Client Ave, Los Angeles, CA 90001"
                />
              </div>
            </div>
          </div>

          {/* Bank Information */}
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-2 sm:mr-3 text-xs sm:text-sm">4</span>
              Pay To (Bank Information)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bank Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={bankInfo.bankName}
                  onChange={(e) => setBankInfo({ ...bankInfo, bankName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="First National Bank"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={bankInfo.accountName}
                  onChange={(e) => setBankInfo({ ...bankInfo, accountName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="ACME Corporation"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account No. <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={bankInfo.accountNo}
                  onChange={(e) => setBankInfo({ ...bankInfo, accountNo: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="1234567890"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Branch <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={bankInfo.branch}
                  onChange={(e) => setBankInfo({ ...bankInfo, branch: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Downtown Branch"
                />
              </div>
            </div>
          </div>

          {/* Invoice Items */}
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-2 sm:mr-3 text-xs sm:text-sm">5</span>
              Invoice Items
            </h2>
            <InvoiceItems items={items} setItems={setItems} />
          </div>

          {/* Payment Schedule */}
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-2 sm:mr-3 text-xs sm:text-sm">6</span>
              Payment Schedule (Optional)
            </h2>
            <div className="bg-gray-50 rounded-lg p-3 sm:p-4 lg:p-6">
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-4">
                <button
                  type="button"
                  onClick={() => {
                    setUsePaymentSchedule(true);
                    setPaymentSchedule([
                      { name: 'INITIAL PAYMENT', percentage: 50, isPaid: false },
                      { name: 'FINAL PAYMENT', percentage: 50, isPaid: false }
                    ]);
                  }}
                  className="px-3 sm:px-4 py-2 bg-green-500 text-white text-xs sm:text-sm rounded-lg hover:bg-green-600 transition"
                >
                  50-50 Split
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUsePaymentSchedule(true);
                    setPaymentSchedule([
                      { name: 'ADVANCE PAYMENT', percentage: 30, isPaid: false },
                      { name: 'MID DEVELOPMENT', percentage: 30, isPaid: false },
                      { name: 'FINAL PAYMENT', percentage: 40, isPaid: false }
                    ]);
                  }}
                  className="px-3 sm:px-4 py-2 bg-blue-500 text-white text-xs sm:text-sm rounded-lg hover:bg-blue-600 transition"
                >
                  30-30-40 Split
                </button>
              </div>
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="usePaymentSchedule"
                  checked={usePaymentSchedule}
                  onChange={(e) => setUsePaymentSchedule(e.target.checked)}
                  className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="usePaymentSchedule" className="ml-2 text-sm font-medium text-gray-900">
                  Add payment schedule (if unchecked, complete payment will be due)
                </label>
              </div>
              
              {usePaymentSchedule && (
                <div className="space-y-3">
                  {paymentSchedule.map((payment, index) => (
                    <div key={index} className="bg-white p-3 sm:p-4 rounded-lg border border-gray-200">
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 sm:items-end">
                        <div className="sm:col-span-5">
                          <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                            Payment Name
                          </label>
                          <input
                            type="text"
                            value={payment.name}
                            onChange={(e) => {
                              const newSchedule = [...paymentSchedule];
                              newSchedule[index].name = e.target.value;
                              setPaymentSchedule(newSchedule);
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                            placeholder="ADVANCE PAYMENT"
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                            Percentage (%)
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={payment.percentage}
                            onChange={(e) => {
                              const newSchedule = [...paymentSchedule];
                              newSchedule[index].percentage = parseFloat(e.target.value) || 0;
                              setPaymentSchedule(newSchedule);
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                            Status
                          </label>
                          <div className="flex items-center sm:h-10">
                            <input
                              type="checkbox"
                              id={`payment-status-${index}`}
                              checked={payment.isPaid}
                              onChange={(e) => {
                                const newSchedule = [...paymentSchedule];
                                newSchedule[index].isPaid = e.target.checked;
                                setPaymentSchedule(newSchedule);
                              }}
                              className="w-5 h-5 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500"
                            />
                            <label htmlFor={`payment-status-${index}`} className="ml-2 text-sm font-medium text-gray-900">
                              {payment.isPaid ? (
                                <span className="text-green-600">✓ Paid</span>
                              ) : (
                                <span className="text-red-600">✗ Unpaid</span>
                              )}
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="flex gap-2 mt-4">
                    <button
                      type="button"
                      onClick={() => setPaymentSchedule([...paymentSchedule, { name: '', percentage: 0, isPaid: false }])}
                      className="px-4 py-2 min-h-[44px] bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                      + Add Payment
                    </button>
                    {paymentSchedule.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setPaymentSchedule(paymentSchedule.slice(0, -1))}
                        className="px-4 py-2 min-h-[44px] bg-red-500 text-white rounded-lg hover:bg-red-600"
                      >
                        - Remove Last
                      </button>
                    )}
                  </div>
                  <div className="text-sm text-gray-600 mt-2">
                    Total: {paymentSchedule.reduce((sum, p) => sum + p.percentage, 0)}% 
                    {paymentSchedule.reduce((sum, p) => sum + p.percentage, 0) !== 100 && 
                      <span className="text-red-500 ml-2">(Should equal 100%)</span>
                    }
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Totals Summary */}
          <div className="mb-6 sm:mb-8 bg-gray-50 rounded-lg p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Payment Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span className="font-semibold">{formatCurrency(totals.subtotal)}</span>
              </div>
              
              {usePaymentSchedule && totals.schedule.length > 0 && (
                <div className="border-t pt-3">
                  <div className="bg-yellow-50 rounded-lg p-4 space-y-2">
                    <p className="text-sm font-medium text-yellow-800 mb-2">Payment Breakdown:</p>
                    {totals.schedule.map((payment, index) => (
                      <div key={index} className="flex justify-between text-sm text-yellow-900">
                        <span>
                          {payment.name} ({payment.percentage}%)
                          {payment.isPaid ? (
                            <span className="ml-2 text-green-600 font-semibold">✓ PAID</span>
                          ) : (
                            <span className="ml-2 text-red-600 font-semibold">DUE</span>
                          )}
                        </span>
                        <span className="font-semibold">{formatCurrency(payment.amount)}</span>
                      </div>
                    ))}
                  </div>
                  {totals.totalPaid > 0 && (
                    <div className="flex justify-between text-sm text-green-600 font-semibold mt-2">
                      <span>Total Paid:</span>
                      <span>{formatCurrency(totals.totalPaid)}</span>
                    </div>
                  )}
                </div>
              )}
              
              <div className="flex justify-between text-xl font-bold border-t-2 pt-3" style={{ color: totals.amountDueNow > 0 ? '#dc2626' : '#16a34a' }}>
                <span>{usePaymentSchedule ? 'Amount Due:' : 'Total Amount:'}</span>
                <span>{formatCurrency(totals.amountDueNow)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-2 sm:mr-3 text-xs sm:text-sm">7</span>
              Additional Notes
            </h2>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows="4"
              className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
              placeholder="Thank you for your business. We appreciate your trust and partnership."
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-stretch sm:justify-end">
            <button
              type="submit"
              className="w-full sm:w-auto min-h-[44px] bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 sm:px-8 rounded-lg transition duration-200 shadow-lg hover:shadow-xl text-sm sm:text-base"
            >
              Preview Invoice →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default InvoiceForm;
