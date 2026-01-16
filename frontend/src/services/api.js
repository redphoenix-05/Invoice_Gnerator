import jsPDF from 'jspdf';
import 'jspdf-autotable';

/**
 * Generate and download invoice PDF from invoice data
 * @param {HTMLElement} element - The HTML element containing invoice data (used to extract data attributes)
 * @param {string} filename - Desired filename
 * @returns {Promise<void>}
 */
export const generateInvoicePDF = async (element, filename) => {
  console.log('Starting PDF generation...');
  
  if (!element) {
    throw new Error('No element provided for PDF generation');
  }
  
  try {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 15;
    let yPosition = margin;

    // Extract data from the DOM
    const companyName = element.querySelector('h1')?.textContent || '';
    const companyNameImage = element.querySelector('img[alt*="' + (element.querySelector('h1')?.textContent || '') + '"]')?.src || null;
    const companyDetails = Array.from(element.querySelectorAll('.flex.items-start.gap-4 > div > p')).map(p => p.textContent);
    const logo = element.querySelector('img[alt*="Logo"]')?.src || null;
    
    // Invoice details
    const invoiceNo = element.textContent.match(/INVOICE NO:\s*([^\n]+)/)?.[1]?.trim() || '';
    const invoiceDate = element.textContent.match(/DATE:\s*([^\n]+)/)?.[1]?.trim() || '';
    const dueDate = element.textContent.match(/DUE DATE:\s*([^\n]+)/)?.[1]?.trim() || '';
    
    // Client details
    const issuedToSection = element.textContent.match(/ISSUED TO:([\s\S]*?)PAY TO:/)?.[1] || '';
    const issuedToLines = issuedToSection.split('\n').filter(line => line.trim() && !line.includes('ISSUED TO'));
    
    // Bank details
    const payToSection = element.textContent.match(/PAY TO:([\s\S]*?)DESCRIPTION/)?.[1] || '';
    const payToLines = payToSection.split('\n').filter(line => line.trim() && !line.includes('PAY TO'));
    
    // Items table
    const itemRows = [];
    const tableBody = element.querySelector('tbody');
    if (tableBody) {
      const rows = tableBody.querySelectorAll('tr');
      rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 4 && !row.classList.contains('bg-gray-100')) {
          itemRows.push([
            cells[0].textContent.trim(),
            cells[1].textContent.trim(),
            cells[2].textContent.trim(),
            cells[3].textContent.trim()
          ]);
        }
      });
    }
    
    // Totals
    const subtotalMatch = element.textContent.match(/SUBTOTAL\s+([\d,]+\s+BDT)/);
    const subtotal = subtotalMatch ? subtotalMatch[1].trim() : '0 BDT';
    
    const amountDueMatch = element.textContent.match(/(?:TOTAL AMOUNT DUE|AMOUNT DUE)\s+([\d,]+\s+BDT)/);
    const amountDue = amountDueMatch ? amountDueMatch[1].trim() : subtotal;
    
    // Payment schedule
    const hasPaymentSchedule = element.textContent.includes('PAYMENT SCHEDULE');
    let scheduleRows = [];
    if (hasPaymentSchedule) {
      const scheduleTable = element.querySelectorAll('table')[1];
      if (scheduleTable) {
        const scheduleBody = scheduleTable.querySelector('tbody');
        if (scheduleBody) {
          const rows = scheduleBody.querySelectorAll('tr');
          rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            if (cells.length >= 2) {
              scheduleRows.push([
                cells[0].textContent.trim(),
                cells[1].textContent.trim()
              ]);
            }
          });
        }
      }
    }
    
    // Notes
    const notesSection = element.querySelector('.mt-10');
    const notes = notesSection && !notesSection.classList.contains('pt-6') ? notesSection.textContent.trim() : '';
    
    // Footer
    const footer = element.querySelector('.mt-16.pt-6.border-t');
    const footerText = footer ? Array.from(footer.querySelectorAll('p')).map(p => p.textContent.trim()) : [];

    // Add logo if available
    if (logo && logo.startsWith('data:image')) {
      try {
        pdf.addImage(logo, 'PNG', margin, yPosition, 28, 28);
      } catch (e) {
        console.warn('Could not add logo:', e);
      }
    }

    // Company name - either as image or text
    const startX = logo ? margin + 32 : margin;
    if (companyNameImage && companyNameImage.startsWith('data:image')) {
      try {
        // Add company name as image
        pdf.addImage(companyNameImage, 'PNG', startX, yPosition + 2, 0, 10); // height 10mm, width auto
      } catch (e) {
        console.warn('Could not add company name image, using text:', e);
        pdf.setFontSize(20);
        pdf.setFont('helvetica', 'bold');
        pdf.text(companyName, startX, yPosition + 7);
      }
    } else if (companyName) {
      pdf.setFontSize(20);
      pdf.setFont('helvetica', 'bold');
      pdf.text(companyName, startX, yPosition + 7);
    }
    
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    let detailY = yPosition + 13;
    companyDetails.forEach(detail => {
      if (detail) {
        pdf.text(detail, startX, detailY);
        detailY += 5;
      }
    });

    // Invoice details (right side)
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'bold');
    const rightX = pageWidth - margin - 60;
    pdf.text('INVOICE NO:', rightX, yPosition + 7);
    pdf.text('DATE:', rightX, yPosition + 12);
    pdf.text('DUE DATE:', rightX, yPosition + 17);
    
    pdf.setFont('helvetica', 'normal');
    pdf.text(invoiceNo, rightX + 32, yPosition + 7);
    pdf.text(invoiceDate, rightX + 32, yPosition + 12);
    pdf.text(dueDate, rightX + 32, yPosition + 17);

    yPosition = Math.max(detailY, yPosition + 20) + 10;

    // Issued To and Pay To sections
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'bold');
    pdf.text('ISSUED TO:', margin, yPosition);
    
    pdf.setFont('helvetica', 'normal');
    let issuedToY = yPosition + 5;
    issuedToLines.slice(0, 4).forEach(line => {
      pdf.text(line.trim(), margin, issuedToY);
      issuedToY += 5;
    });

    pdf.setFont('helvetica', 'bold');
    pdf.text('PAY TO:', pageWidth - margin - 80, yPosition);
    
    pdf.setFont('helvetica', 'normal');
    let payToY = yPosition + 5;
    payToLines.slice(0, 4).forEach(line => {
      pdf.text(line.trim(), pageWidth - margin - 80, payToY);
      payToY += 5;
    });

    yPosition = Math.max(issuedToY, payToY) + 5;

    // Items table with proper alignment
    if (itemRows.length > 0) {
      pdf.autoTable({
        startY: yPosition,
        head: [['DESCRIPTION', 'UNIT PRICE\n(BDT)', 'QTY', 'TOTAL\n(BDT)']],
        body: itemRows,
        theme: 'grid',
        styles: {
          fontSize: 10,
          cellPadding: 4,
          valign: 'middle',
          halign: 'center',
          lineWidth: 0.1,
          lineColor: [200, 200, 200]
        },
        headStyles: {
          fillColor: [243, 244, 246],
          textColor: [0, 0, 0],
          fontStyle: 'bold',
          halign: 'center',
          valign: 'middle'
        },
        columnStyles: {
          0: { halign: 'left', cellWidth: 90 },
          1: { halign: 'center', cellWidth: 30 },
          2: { halign: 'center', cellWidth: 20 },
          3: { halign: 'right', cellWidth: 40 }
        },
        margin: { left: margin, right: margin }
      });

      yPosition = pdf.lastAutoTable.finalY + 0.5;

      // Subtotal row
      pdf.autoTable({
        startY: yPosition,
        body: [['SUBTOTAL', subtotal]],
        theme: 'plain',
        styles: {
          fontSize: 10,
          cellPadding: 4,
          fontStyle: 'bold',
          fillColor: [243, 244, 246]
        },
        columnStyles: {
          0: { halign: 'right', cellWidth: 140 },
          1: { halign: 'right', cellWidth: 40 }
        },
        margin: { left: margin, right: margin }
      });

      yPosition = pdf.lastAutoTable.finalY + 5;
    }

    // Payment schedule if present
    if (hasPaymentSchedule && scheduleRows.length > 0) {
      pdf.autoTable({
        startY: yPosition,
        head: [['PAYMENT SCHEDULE', 'AMOUNT']],
        body: scheduleRows,
        theme: 'grid',
        styles: {
          fontSize: 10,
          cellPadding: 4,
          valign: 'middle',
          lineWidth: 0.1,
          lineColor: [200, 200, 200]
        },
        headStyles: {
          fillColor: [243, 244, 246],
          textColor: [0, 0, 0],
          fontStyle: 'bold'
        },
        columnStyles: {
          0: { halign: 'left', cellWidth: 140 },
          1: { halign: 'right', cellWidth: 40 }
        },
        margin: { left: margin, right: margin }
      });

      yPosition = pdf.lastAutoTable.finalY + 5;
    }

    // Total Amount Due
    pdf.setFillColor(0, 0, 0);
    pdf.rect(margin, yPosition, pageWidth - 2 * margin, 10, 'F');
    
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'bold');
    pdf.text(hasPaymentSchedule ? 'AMOUNT DUE' : 'TOTAL AMOUNT DUE', margin + 3, yPosition + 6.5);
    pdf.text(amountDue, pageWidth - margin - 3, yPosition + 6.5, { align: 'right' });
    
    pdf.setTextColor(0, 0, 0);
    yPosition += 15;

    // Notes
    if (notes) {
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      const splitNotes = pdf.splitTextToSize(notes, pageWidth - 2 * margin);
      pdf.text(splitNotes, margin, yPosition);
      yPosition += splitNotes.length * 5 + 5;
    }

    // Footer
    if (footerText.length > 0) {
      const footerY = Math.max(yPosition + 10, pageHeight - 25);
      pdf.setDrawColor(200, 200, 200);
      pdf.line(margin, footerY - 5, pageWidth - margin, footerY - 5);
      
      pdf.setFontSize(9);
      pdf.setTextColor(100, 100, 100);
      pdf.text(footerText[0] || '', pageWidth / 2, footerY, { align: 'center' });
      if (footerText[1]) {
        pdf.setTextColor(120, 120, 120);
        pdf.text(footerText[1], pageWidth / 2, footerY + 4, { align: 'center' });
      }
    }

    // Save PDF
    pdf.save(filename);
    console.log('PDF generation completed successfully!');
  } catch (error) {
    console.error('Error generating PDF:', error);
    console.error('Error stack:', error.stack);
    throw error;
  }
};
