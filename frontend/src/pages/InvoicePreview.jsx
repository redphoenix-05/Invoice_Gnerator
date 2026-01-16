import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { generateInvoicePDF } from '../services/api';

function InvoicePreview() {
  const location = useLocation();
  const navigate = useNavigate();
  const invoiceRef = useRef(null);
  const [invoiceData, setInvoiceData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [invoiceDate, setInvoiceDate] = useState('');

  useEffect(() => {

    if (!location.state?.invoiceData) {
      navigate('/');
      return;
    }

    const data = location.state.invoiceData;
    
    setInvoiceNumber(data.invoiceInfo.invoiceNo);
    setInvoiceDate(data.invoiceInfo.date);

    const subtotal = data.items.reduce((sum, item) => 
      sum + (item.quantity * item.unitPrice), 0
    );

    let schedule = [];
    let amountDueNow = subtotal;
    let totalPaid = 0;
    
    if (data.usePaymentSchedule && data.paymentSchedule && data.paymentSchedule.length > 0) {
      schedule = data.paymentSchedule.map((p) => {
        const amount = subtotal * (p.percentage / 100);
        if (p.isPaid) {
          totalPaid += amount;
        }
        return {
          name: p.name,
          percentage: p.percentage,
          amount: amount,
          isPaid: p.isPaid
        };
      });
      amountDueNow = schedule.filter(s => !s.isPaid).reduce((sum, s) => sum + s.amount, 0);
    }

    setInvoiceData({
      ...data,
      subtotal,
      schedule,
      amountDueNow,
      totalPaid
    });
  }, [location, navigate]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', {
      maximumFractionDigits: 0
    }).format(amount) + ' BDT';
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const handleDownloadPDF = async () => {
    console.log('PDF download button clicked');
    console.log('Invoice ref:', invoiceRef.current);
    console.log('Invoice number:', invoiceNumber);
    
    if (!invoiceRef.current) {
      console.error('Invoice ref is null!');
      alert('Error: Invoice content not found. Please refresh the page.');
      return;
    }
    
    try {
      setIsGenerating(true);
      console.log('Calling generateInvoicePDF...');
      await generateInvoicePDF(invoiceRef.current, `invoice-${invoiceNumber}.pdf`);
      console.log('PDF generated successfully!');
      alert('PDF downloaded successfully!');
    } catch (error) {
      console.error('PDF generation error:', error);
      alert(`Failed to generate PDF: ${error.message}. Check browser console for details.`);
    } finally {
      setIsGenerating(false);
    }
  };

  if (!invoiceData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading invoice...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-4 sm:py-8 lg:py-12 px-3 sm:px-4 lg:px-8 bg-gray-100">
      <div className="max-w-4xl mx-auto">
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 mb-4 sm:mb-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center sm:justify-start min-h-[44px] text-gray-600 hover:text-gray-800 font-medium text-sm sm:text-base py-2"
          >
            ← Back to Form
          </button>
          <button
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-6 min-h-[44px] rounded-lg transition duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-sm sm:text-base"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating PDF...
              </>
            ) : (
              <>
                📄 Download PDF
              </>
            )}
          </button>
        </div>

        {/* Invoice Preview */}
        <div ref={invoiceRef} className="bg-white rounded-lg shadow-xl p-4 sm:p-8 lg:p-16">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6 sm:gap-4 mb-6 sm:mb-10">
            {/* Company Info */}
            <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 w-full sm:w-auto">
              {invoiceData.companyLogo && (
                <img 
                  src={invoiceData.companyLogo} 
                  alt="Company Logo" 
                  className="w-20 h-20 sm:w-24 lg:w-28 sm:h-24 lg:h-28 object-contain"
                />
              )}
              <div className="w-full sm:w-auto">
                {invoiceData.companyNameImage ? (
                  <img 
                    src={invoiceData.companyNameImage} 
                    alt={invoiceData.companyInfo.name} 
                    className="h-8 sm:h-10 mb-2 sm:mb-3 object-contain"
                    style={{ maxWidth: '200px' }}
                  />
                ) : (
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">{invoiceData.companyInfo.name}</h1>
                )}
                <p className="text-sm sm:text-base text-gray-800">{invoiceData.companyInfo.address}</p>
                <p className="text-sm sm:text-base text-gray-800">Mobile: {invoiceData.companyInfo.mobile}</p>
                <p className="text-sm sm:text-base text-gray-800">Email: {invoiceData.companyInfo.email}</p>
                {invoiceData.companyInfo.website && <p className="text-sm sm:text-base text-gray-800">Web: {invoiceData.companyInfo.website}</p>}
              </div>
            </div>

            <div className="w-full sm:w-auto">
              <div className="flex gap-3 sm:gap-4 mb-1">
                <span className="text-sm sm:text-base font-semibold text-gray-900 w-20 sm:w-24">INVOICE NO:</span>
                <span className="text-sm sm:text-base text-gray-900">{invoiceData.invoiceInfo.invoiceNo}</span>
              </div>
              <div className="flex gap-3 sm:gap-4 mb-1">
                <span className="text-sm sm:text-base font-semibold text-gray-900 w-20 sm:w-24">DATE:</span>
                <span className="text-sm sm:text-base text-gray-900">{formatDate(invoiceData.invoiceInfo.date)}</span>
              </div>
              <div className="flex gap-3 sm:gap-4">
                <span className="text-sm sm:text-base font-semibold text-gray-900 w-20 sm:w-24">DUE DATE:</span>
                <span className="text-sm sm:text-base text-gray-900">{formatDate(invoiceData.invoiceInfo.dueDate)}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-9">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-gray-900 uppercase mb-2">ISSUED TO:</h3>
              <p className="text-sm sm:text-base text-gray-800">{invoiceData.clientInfo.name}</p>
              {invoiceData.clientInfo.company && <p className="text-sm sm:text-base text-gray-800">{invoiceData.clientInfo.company}</p>}
              <p className="text-sm sm:text-base text-gray-800">{invoiceData.clientInfo.phone}</p>
              <p className="text-sm sm:text-base text-gray-800">{invoiceData.clientInfo.address}</p>
            </div>

            <div className="hidden lg:block"></div>

            {/* Pay To */}
            <div>
              <h3 className="text-sm sm:text-base font-bold text-gray-900 uppercase mb-2">PAY TO:</h3>
              <p className="text-sm sm:text-base text-gray-800">{invoiceData.bankInfo.bankName}</p>
              <p className="text-sm sm:text-base text-gray-800">Account Name: {invoiceData.bankInfo.accountName}</p>
              <p className="text-sm sm:text-base text-gray-800">Account No.: {invoiceData.bankInfo.accountNo}</p>
              <p className="text-sm sm:text-base text-gray-800">{invoiceData.bankInfo.branch}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="overflow-x-auto mb-6 sm:mb-8">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="bg-gray-100 border-b-2 border-gray-300">
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-3 font-semibold text-xs sm:text-sm lg:text-base text-gray-900">DESCRIPTION</th>
                  <th className="text-center py-2 sm:py-3 px-2 sm:px-3 font-semibold text-xs sm:text-sm lg:text-base text-gray-900">UNIT PRICE<br className="hidden sm:inline"/><span className="sm:hidden"> </span>(BDT)</th>
                  <th className="text-center py-2 sm:py-3 px-2 sm:px-3 font-semibold text-xs sm:text-sm lg:text-base text-gray-900">QTY</th>
                  <th className="text-right py-2 sm:py-3 px-2 sm:px-3 font-semibold text-xs sm:text-sm lg:text-base text-gray-900">TOTAL<br className="hidden sm:inline"/><span className="sm:hidden"> </span>(BDT)</th>
                </tr>
              </thead>
              <tbody>
                {invoiceData.items.map((item, index) => (
                  <tr key={index} className="border-b border-gray-200">
                    <td className="py-2 sm:py-3 px-2 sm:px-3 text-xs sm:text-sm lg:text-base text-gray-900">{item.description}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3 text-center text-xs sm:text-sm lg:text-base text-gray-900">{formatCurrency(item.unitPrice)}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3 text-center text-xs sm:text-sm lg:text-base text-gray-900">{item.quantity}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3 text-right font-semibold text-xs sm:text-sm lg:text-base text-gray-900">
                      {formatCurrency(item.quantity * item.unitPrice)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-gray-100 font-semibold border-t-2 border-gray-300">
                  <td colSpan="3" className="py-3 sm:py-4 px-2 sm:px-3 text-right text-xs sm:text-sm lg:text-base text-gray-900">SUBTOTAL</td>
                  <td className="py-3 sm:py-4 px-2 sm:px-3 text-right text-xs sm:text-sm lg:text-base text-gray-900">{formatCurrency(invoiceData.subtotal)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Payment Schedule (if applicable) */}
          {invoiceData.usePaymentSchedule && invoiceData.schedule && invoiceData.schedule.length > 0 ? (
            <>
              <div className="border border-gray-200 rounded mb-4 sm:mb-6 overflow-x-auto">
                <table className="w-full min-w-[400px]">
                  <thead>
                    <tr className="bg-gray-100 border-b-2 border-gray-300">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-3 font-semibold text-xs sm:text-sm lg:text-base text-gray-900">PAYMENT SCHEDULE</th>
                      <th className="text-right py-2 sm:py-3 px-2 sm:px-3 font-semibold text-xs sm:text-sm lg:text-base text-gray-900">AMOUNT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceData.schedule.map((payment, index) => (
                      <tr key={index} className="border-b border-gray-200">
                        <td className="py-2 sm:py-3 px-2 sm:px-3 text-xs sm:text-sm lg:text-base text-gray-900">
                          {payment.name} ({payment.percentage}%)
                          {payment.isPaid ? (
                            <span className="ml-2 text-green-600 font-semibold text-xs sm:text-sm">✓ PAID</span>
                          ) : (
                            <span className="ml-2 text-red-600 font-semibold text-xs sm:text-sm">✗ DUE</span>
                          )}
                        </td>
                        <td className="py-2 sm:py-3 px-2 sm:px-3 text-right text-xs sm:text-sm lg:text-base" style={{ color: payment.isPaid ? '#16a34a' : '#dc2626' }}>
                          {formatCurrency(payment.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {invoiceData.totalPaid > 0 && (
                <div className="border border-green-200 rounded overflow-hidden mb-3 bg-green-50">
                  <div className="px-3 sm:px-4 py-2 sm:py-3 flex justify-between items-center">
                    <span className="font-semibold text-xs sm:text-sm lg:text-base text-green-700">Total Paid</span>
                    <span className="font-semibold text-xs sm:text-sm lg:text-base text-green-700">{formatCurrency(invoiceData.totalPaid)}</span>
                  </div>
                </div>
              )}

              <div className="border-2 border-gray-900 rounded overflow-hidden mb-4 sm:mb-6">
                <div className="px-3 sm:px-4 py-2 sm:py-3 flex justify-between items-center bg-gray-900 text-white">
                  <span className="font-bold text-xs sm:text-sm lg:text-base">AMOUNT DUE</span>
                  <span className="font-bold text-xs sm:text-sm lg:text-base">{formatCurrency(invoiceData.amountDueNow)}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="border-2 border-gray-900 rounded overflow-hidden mb-4 sm:mb-6">
              <div className="px-3 sm:px-4 py-2 sm:py-3 flex justify-between items-center bg-gray-900 text-white">
                <span className="font-bold text-xs sm:text-sm lg:text-base">TOTAL AMOUNT DUE</span>
                <span className="font-bold text-xs sm:text-sm lg:text-base">{formatCurrency(invoiceData.subtotal)}</span>
              </div>
            </div>
          )}

          {/* Notes */}
          {invoiceData.notes && (
            <div className="mt-6 sm:mt-10">
              <p className="text-sm sm:text-base text-gray-800">{invoiceData.notes}</p>
            </div>
          )}

          {/* Footer */}
          <div className="mt-10 sm:mt-16 pt-4 sm:pt-6 border-t border-gray-200 text-center">
            <p className="text-gray-600 text-xs sm:text-sm">Thank you for partnering with {invoiceData.companyInfo.name}.</p>
            <p className="text-gray-500 text-xs sm:text-sm mt-1">We value your continued trust and collaboration.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoicePreview;
