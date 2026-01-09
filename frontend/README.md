# Billing & Invoice Generator - Frontend

A modern React frontend application for creating and previewing professional invoices with PDF export functionality.

## Features

- ✨ Clean, modern UI with Tailwind CSS
- 📝 Dynamic invoice form with validation
- ➕ Add/remove invoice items dynamically
- 🧮 Automatic total calculations
- 👀 Real-time invoice preview
- 📄 PDF download functionality
- 📱 Responsive design
- 🎨 Professional invoice layout

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── InvoiceItems.jsx      # Dynamic items list component
│   ├── pages/
│   │   ├── InvoiceForm.jsx       # Invoice creation form
│   │   └── InvoicePreview.jsx    # Invoice preview & PDF download
│   ├── services/
│   │   └── api.js                # API service functions
│   ├── App.jsx                   # Main app component with routing
│   ├── main.jsx                  # App entry point
│   └── index.css                 # Global styles with Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode:
```bash
npm run dev
```

The app will start on `http://localhost:3000`

### Build for Production:
```bash
npm run build
```

### Preview Production Build:
```bash
npm run preview
```

## Application Flow

### 1. Invoice Creation (`/`)
- Fill in company information (name, address, phone, email)
- Fill in client information (name, company, position, address, phone, email)
- Add invoice items (description, quantity, unit price)
- View auto-calculated payment breakdown (30-30-40 split)
- Add optional notes
- Click "Preview Invoice" to proceed

### 2. Invoice Preview (`/preview`)
- View professional invoice layout
- Review all information
- Download PDF invoice
- Go back to edit if needed

## Form Fields

### Company Information (Required)
- Company Name *
- Email *
- Address
- Phone

### Client Information (Required)
- Client Name *
- Client Email *
- Company Name
- Position
- Address
- Phone

### Invoice Items (Required)
- Description *
- Quantity
- Unit Price
- Auto-calculated Line Total

### Additional
- Notes (optional)

## Features Breakdown

### Dynamic Item Management
- Add unlimited invoice items
- Remove items (minimum 1 required)
- Real-time total calculations
- Line-by-line totals

### Payment Split Calculation
Automatically calculates:
- Subtotal
- Advance Payment (30%)
- Mid Development Payment (30%)
- Final Payment (40%)
- Total Amount

### Invoice Preview
- Professional A4-style layout
- Company logo (initial letter circle)
- Organized information sections
- Itemized table
- Payment breakdown highlight
- Notes section
- Signature area

### PDF Generation
- Downloads professional A4 PDF
- Generated filename: `invoice-{number}.pdf`
- Loading state during generation
- Error handling with user feedback

## API Integration

The frontend connects to the backend API at `http://localhost:5000/api`

### Proxy Configuration
Vite is configured to proxy `/api` requests to the backend:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true
  }
}
```

## Styling

### Tailwind CSS Classes Used
- Utility-first approach
- Responsive design (`md:`, `lg:` breakpoints)
- Custom color scheme (blue primary)
- Form styling with focus states
- Button hover effects
- Card layouts with shadows

### Color Scheme
- Primary: Blue (`#3b82f6`)
- Success: Green
- Warning: Yellow
- Danger: Red
- Gray scale for text and backgrounds

## Components

### InvoiceItems Component
Manages the dynamic list of invoice items with:
- Add item functionality
- Remove item functionality
- Item field updates
- Line total calculations
- Validation

### InvoiceForm Page
Main form with:
- Company info section
- Client info section
- Items management
- Payment summary
- Notes section
- Form validation
- Navigation to preview

### InvoicePreview Page
Preview and download functionality:
- Invoice display
- Auto-generated invoice number
- PDF download button
- Back navigation
- Loading states

## Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.1",
  "axios": "^1.6.2",
  "tailwindcss": "^3.4.0",
  "vite": "^5.0.8"
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Responsive Design

- Mobile: 320px and up
- Tablet: 768px and up
- Desktop: 1024px and up

## Troubleshooting

**Backend Connection Issues:**
Ensure the backend server is running on `http://localhost:5000`

**Vite Port Already in Use:**
Change the port in `vite.config.js`:
```javascript
server: {
  port: 3001
}
```

**Tailwind Styles Not Working:**
Rebuild the project:
```bash
npm run build
```

## Future Enhancements

- [ ] Multi-currency support
- [ ] Custom payment split percentages
- [ ] Invoice templates selection
- [ ] Dark mode
- [ ] Print functionality
- [ ] Save draft locally (localStorage)
