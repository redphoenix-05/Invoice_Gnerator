# Dynamic Invoice Generator

A modern, fully dynamic web application for creating and generating professional invoices with custom logo upload, client-side PDF export, and pixel-perfect alignment. Built with React, Vite, and Tailwind CSS.

## 🎯 Features

- ✨ **Fully Dynamic** - No hardcoded values, completely reusable
- 🖼️ **Logo Upload** - Upload your company logo, appears in preview and PDF
- 📝 **Dynamic Invoice Items** - Add, edit, and remove unlimited items
- 🧮 **Automatic Calculations** - Real-time subtotal, tax, and total calculations
- 💳 **Payment Schedules** - Optional payment split with paid/unpaid tracking
- 👀 **Real-time Preview** - See changes instantly before generating PDF
- 📄 **Perfect PDF Export** - Center-aligned tables, professional formatting
- 💼 **No Backend Required** - Fully client-side operation
- 🚀 **Fast and Lightweight** - Built with Vite for optimal performance
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🎨 **Professional Layout** - Clean, modern invoice design

## 🆕 Recent Updates (January 2026)

### Complete Refactoring ✅
- **Removed all hardcoded data** - Company name, addresses, client details are now all dynamic inputs
- **Added logo upload feature** - Users can upload custom logos that appear in preview and PDF
- **Fixed PDF alignment issues** - Switched from html2canvas to jspdf-autotable for perfect table rendering
- **Made fully reusable** - Anyone can use this without modifying code
- **Improved UX** - Better form layout, validation, and user feedback

See [REFACTORING_NOTES.md](REFACTORING_NOTES.md) for detailed changes.

## 🛠️ Tech Stack

- **React 18** - Modern React with Hooks
- **Vite 7** - Lightning-fast build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **React Router DOM 6** - Client-side routing
- **jsPDF 2.5** - Client-side PDF generation
- **jspdf-autotable 3.8** - Professional table rendering in PDFs

## 📁 Project Structure

```
algoOasis_Billing_app/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── InvoiceItems.jsx       # Dynamic items list component
│   │   ├── pages/
│   │   │   ├── InvoiceForm.jsx        # Invoice creation form
│   │   │   └── InvoicePreview.jsx     # Invoice preview & PDF export
│   │   ├── services/
│   │   │   └── api.js                 # PDF generation service
│   │   ├── config/
│   │   │   └── company.js             # Company info configuration
│   │   ├── App.jsx                    # Main app component with routing
│   │   ├── main.jsx                   # App entry point
│   │   └── index.css                  # Global styles with Tailwind
│   ├── public/
│   │   └── images/                    # Company logo and images
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── README.md
├── install.ps1                        # Automated installation script
├── start.ps1                          # Automated start script
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Quick Start (Windows)

Use the provided PowerShell scripts for easy setup:

#### Option 1: Automated Setup
1. **Run the installation script:**
```powershell
.\install.ps1
```

2. **Start the application:**
```powershell
.\start.ps1
```

The application will automatically open on `http://localhost:3000`

#### Option 2: Manual Setup

1. **Clone or navigate to the your desired directory:**
```bash
cd "..."
```

2. **Install Dependencies:**
```bash
cd frontend
npm i
```

3. **Start Development Server:**
```bash
npm run dev
```

Frontend runs on: `http://localhost:3000`

Open your browser and navigate to `http://localhost:3000`

## 📋 How to Use

### Step 1: Enter Company Information
- **Upload Logo** (Optional): Click to upload your company logo image
- Enter company name
- Add address, mobile, email, and website
- All fields are editable with placeholder guidance

### Step 2: Enter Invoice Details
- Set invoice number (e.g., INV-001)
- Select issue date and due date

### Step 3: Add Client Information
- Enter client name (required)
- Add company name (optional)
- Provide phone and address
- All fields use generic placeholders

### Step 4: Enter Bank Details
- Bank name
- Account holder name
- Account number
- Branch name

### Step 5: Add Invoice Items
- Start with one item, click "+ Add Item" for more
- For each item:
  - Description (required)
  - Quantity (default: 1)
  - Unit price
- Line totals calculate automatically
- Remove items with "✕ Remove" button (minimum 1 required)

### Step 6: Payment Schedule (Optional)
- Enable payment schedule checkbox
- Use preset splits (50-50 or 30-30-40) or create custom
- Mark individual payments as Paid/Unpaid
- System calculates amount due based on unpaid items

### Step 7: Add Notes (Optional)
- Custom message, terms, or thank you note

### Step 8: Preview & Download
- Click "Preview Invoice" to see the final invoice
- Review all details in the preview
- Click "📄 Download PDF" to generate and save the invoice
- PDF will match the preview exactly with perfect alignment
- Click "Preview Invoice" button
- Review the professional invoice layout
- Auto-generated invoice number and date

### Step 7: Download PDF
- Click "Download PDF" button
- Professional A4 format PDF downloads client-side
- Filename: `invoice-{number}.pdf`

## 💰 Payment Split Logic

The application automatically calculates payment splits:

```
Total Amount = Sum of all invoice items
Advance Payment = Total × 30%
Mid Development Payment = Total × 30%
Final Payment = Total × 40%
```

## 📄 Invoice Layout

Generated invoices include:

**Header:**
- Company logo (from public/images/)
- "INVOICE" title
- algoOasis branding

**Information Section:**
- Company details (left) - from config/company.js
- Client details (right)

**Invoice Meta:**
- Invoice number (auto-generated: INV-YYYYMMDD-XXXX)
- Invoice date

**Items Table:**
- Description
- Quantity
- Unit Price
- Line Total

**Totals:**
- Subtotal
- Payment breakdown (highlighted):
  - Advance Payment (30%)
  - Mid Development (30%)
  - Final Payment (40%)
- Total amount

**Banking Information:**
- Bank name
- Account holder name
- Account number
- Branch details

**Footer:**
- Notes section
- Authorized signature area
- Generation timestamp

## 🔧 Configuration

### Company Information
Edit [frontend/src/config/company.js](frontend/src/config/company.js):
```javascript
export const companyInfo = {
  name: 'algoOasis',
  address: {
    street: 'Your Address',
    city: 'Your City',
  },
  contact: {
    mobile: '+880 XXXXXXXXXX',
    email: 'your@email.com',
    website: 'https://your-website.com',
  },
  banking: {
    bankName: 'Your Bank',
    accountName: 'Account Holder',
    accountNo: 'XXXXXXXXXXXX',
    branch: 'Branch Name',
  },
  logo: '/images/logo.png',
};
```

### Frontend Port
Change in [frontend/vite.config.js](frontend/vite.config.js):
```javascript
server: {
  port: 3000
}
```

### Payment Split Percentages
Change in [frontend/src/pages/InvoiceForm.jsx](frontend/src/pages/InvoiceForm.jsx):
```javascript
advance: (subtotal * 0.30).toFixed(2),   // Change percentage here
mid: (subtotal * 0.30).toFixed(2),       // Change percentage here
final: (subtotal * 0.40).toFixed(2),     // Change percentage here
```

## 🎨 Customization

### Invoice Styling
Modify [frontend/src/pages/InvoicePreview.jsx](frontend/src/pages/InvoicePreview.jsx) to customize:
- Colors and styling
- Layout structure
- Font sizes
- Section arrangement
- Footer content

### PDF Generation Settings
Adjust in [frontend/src/services/api.js](frontend/src/services/api.js):
```javascript
const canvas = await html2canvas(element, {
  scale: 2,              // Quality (higher = better quality)
  useCORS: true,
  allowTaint: true,
  backgroundColor: '#ffffff'
});
```

### Company Logo
1. Add your logo to `frontend/public/images/`
2. Update the path in [frontend/src/config/company.js](frontend/src/config/company.js):
```javascript
logo: '/images/your-logo.png'
```

## 📦 Building for Production

### Production Build
```bash
cd frontend
npm run build
```

Builds to `frontend/dist/` directory.

### Serve Production Build Locally
```bash
npm run preview
```

### Deploy to Static Hosting
The built files in `frontend/dist/` can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static file hosting service

No backend server required!

## 🔒 Security & Privacy Notes

- ✅ **No data transmission:** All processing happens in your browser
- ✅ **No backend server:** Fully client-side application
- ✅ **No data storage:** Invoice data is not saved or persisted
- ✅ **Privacy-first:** Your data never leaves your computer
- ✅ **Offline capable:** Once loaded, works without internet (for PDF generation)

## 🐛 Troubleshooting

### PDF Not Downloading
- Check browser console for errors
- Ensure browser allows downloads
- Try a different browser (Chrome/Edge recommended)
- Check if pop-up blocker is interfering

### Port Already in Use
Change the port number in [frontend/vite.config.js](frontend/vite.config.js) or kill the process:
```powershell
# Windows PowerShell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

### Installation Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### PDF Quality Issues
Adjust the scale parameter in [frontend/src/services/api.js](frontend/src/services/api.js):
```javascript
scale: 3  // Higher number = better quality (but slower generation)
```

## 📝 Technical Details

### Client-Side PDF Generation
The application uses two main libraries for PDF generation:
1. **html2canvas** - Converts HTML invoice to canvas
2. **jsPDF** - Creates PDF from canvas image

This approach:
- ✅ No server required
- ✅ Works offline
- ✅ Fast generation
- ✅ Privacy-preserving (data stays local)
- ⚠️ File size can be larger than server-rendered PDFs

### Available Scripts

```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
npm run lint        # Run ESLint
```

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

This project is open-source and available for personal and commercial use.

## 🎯 Future Enhancements

- [ ] Multiple currency support
- [ ] Custom payment splits (editable percentages)
- [ ] Multiple invoice templates
- [ ] LocalStorage for saving draft invoices
- [ ] Email integration
- [ ] Dark mode
- [ ] Multi-language support (i18n)
- [ ] Tax calculations
- [ ] Discount support
- [ ] Recurring invoice templates
- [ ] Export to Excel/CSV
- [ ] Invoice history management
- [ ] Custom branding per invoice

## 💡 Notes

- **No Backend:** Fully client-side application - no server needed
- **PDF Generation:** Uses jsPDF + html2canvas for client-side PDF creation
- **A4 Format:** All PDFs are generated in A4 paper size
- **Payment Terms:** 30-30-40 split is configurable in code
- **Privacy:** All data processing happens in your browser
- **Company Info:** Configured via [frontend/src/config/company.js](frontend/src/config/company.js)

## 📞 Support

For detailed frontend documentation, check:
- Frontend README: [frontend/README.md](frontend/README.md)

---

**Built with ❤️ by algoOasis using React, Vite, and Tailwind CSS**

Website: [https://algo-oasis.com](https://algo-oasis.com)  
Email: contact@algo-oasis.com
