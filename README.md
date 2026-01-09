# Billing & Invoice Generator

A full-stack MERN-style web application for creating and generating professional billing invoices with PDF export. Built with React, Node.js, Express, and Puppeteer.

## 🎯 Features

- ✨ Modern, clean user interface
- 📝 Dynamic invoice creation form
- 🧮 Automatic calculations (30-30-40 payment split)
- 👀 Real-time invoice preview
- 📄 Professional A4 PDF generation
- 💼 No database - all in-memory processing
- 🚀 Fast and lightweight
- 📱 Responsive design

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite (build tool)
- Tailwind CSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- Puppeteer (PDF generation)
- CORS enabled

## 📁 Project Structure

```
billing-app/
├── backend/
│   ├── routes/
│   │   └── invoiceRoutes.js
│   ├── controllers/
│   │   └── invoiceController.js
│   ├── utils/
│   │   ├── helpers.js
│   │   └── invoiceTemplate.js
│   ├── server.js
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── InvoiceItems.jsx
│   │   ├── pages/
│   │   │   ├── InvoiceForm.jsx
│   │   │   └── InvoicePreview.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory:**
```bash
cd "e:\Programming\AlgoOasis\Billing Website\billing-app"
```

2. **Install Backend Dependencies:**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies:**
```bash
cd ../frontend
npm install
```

### Running the Application

You need to run both backend and frontend servers:

#### Terminal 1 - Backend Server
```bash
cd backend
npm start
```
Backend runs on: `http://localhost:5000`

#### Terminal 2 - Frontend Development Server
```bash
cd frontend
npm run dev
```
Frontend runs on: `http://localhost:3000`

Open your browser and navigate to `http://localhost:3000`

## 📋 How to Use

### Step 1: Fill Company Information
- Enter your company name, address, phone, and email
- Required fields: Company Name and Email

### Step 2: Fill Client Information
- Enter client name, company, position, address, phone, and email
- Required fields: Client Name and Email

### Step 3: Add Invoice Items
- Click "Add Item" to add services/products
- For each item, provide:
  - Description (required)
  - Quantity
  - Unit price
- Line totals calculate automatically
- Remove items using the "Remove" button

### Step 4: View Payment Summary
- Subtotal displays automatically
- Payment breakdown shows:
  - Advance Payment: 30%
  - Mid Development: 30%
  - Final Payment: 40%
- Total amount calculates automatically

### Step 5: Add Notes (Optional)
- Add any additional terms, conditions, or notes

### Step 6: Preview Invoice
- Click "Preview Invoice" button
- Review the professional invoice layout
- Auto-generated invoice number and date

### Step 7: Download PDF
- Click "Download PDF" button
- Professional A4 format PDF downloads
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
- Company logo (initial letter circle)
- "INVOICE" title

**Information Section:**
- Company details (left)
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
- Payment breakdown (highlighted)
- Total amount

**Footer:**
- Notes section
- Authorized signature area
- Generation timestamp

## 🔧 Configuration

### Backend Port
Change in `backend/server.js`:
```javascript
const PORT = process.env.PORT || 5000;
```

### Frontend Port
Change in `frontend/vite.config.js`:
```javascript
server: {
  port: 3000
}
```

### API Proxy
Configured in `frontend/vite.config.js`:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true
  }
}
```

## 🎨 Customization

### Invoice Template
Modify `backend/utils/invoiceTemplate.js` to customize:
- Colors and styling
- Layout structure
- Font sizes
- Logo design
- Footer content

### Payment Split Percentages
Change in `backend/controllers/invoiceController.js`:
```javascript
invoiceData.advance = subtotal * 0.30;  // Change percentage here
invoiceData.mid = subtotal * 0.30;      // Change percentage here
invoiceData.final = subtotal * 0.40;    // Change percentage here
```

## 📦 Building for Production

### Frontend Production Build
```bash
cd frontend
npm run build
```

Builds to `frontend/dist/` directory.

### Serve Production Build
```bash
npm run preview
```

## 🔒 Security Notes

- No sensitive data is stored
- All data processed in-memory only
- CORS enabled for development
- No authentication required (add if needed for production)

## 🐛 Troubleshooting

### Puppeteer Installation Issues
```bash
cd backend
npm install puppeteer --unsafe-perm=true
```

### Port Already in Use
Change the port numbers in configuration files or kill the process:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill
```

### Backend Connection Error
- Ensure backend is running on port 5000
- Check proxy configuration in `vite.config.js`
- Verify CORS is enabled in backend

### PDF Not Downloading
- Check browser console for errors
- Ensure Puppeteer is installed correctly
- Verify backend API is responding

## 📝 API Documentation

### POST /api/invoice/generate
Generates a PDF invoice.

**Request:**
```json
{
  "companyInfo": { "name": "...", "email": "..." },
  "clientInfo": { "name": "...", "email": "..." },
  "items": [{ "description": "...", "quantity": 1, "unitPrice": 100 }],
  "notes": "..."
}
```

**Response:** PDF file (application/pdf)

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

## 🤝 Contributing

This is a standalone project. Feel free to fork and modify for your needs.

## 📄 License

This project is open-source and available for personal and commercial use.

## 🎯 Future Enhancements

- [ ] Multiple currency support
- [ ] Custom payment splits
- [ ] Invoice templates library
- [ ] Email sending functionality
- [ ] Invoice history (with localStorage)
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Tax calculations
- [ ] Discount support

## 💡 Notes

- **No Database:** All invoice data is processed in-memory and not persisted
- **PDF Generation:** Uses Puppeteer to convert HTML to professional PDF
- **A4 Format:** All PDFs are generated in A4 paper size
- **Payment Terms:** 30-30-40 split is hardcoded but easily customizable

## 📞 Support

For issues or questions, check:
- Backend README: `backend/README.md`
- Frontend README: `frontend/README.md`

---

**Built with ❤️ using React, Node.js, and Puppeteer**
