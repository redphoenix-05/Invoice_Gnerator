import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Generate and download invoice PDF from HTML element
 * @param {HTMLElement} element - The HTML element to convert to PDF
 * @param {string} filename - Desired filename
 * @returns {Promise<void>}
 */
export const generateInvoicePDF = async (element, filename) => {
  console.log('Starting PDF generation...');
  console.log('Element:', element);
  console.log('Filename:', filename);
  
  if (!element) {
    throw new Error('No element provided for PDF generation');
  }
  
  try {
    console.log('Creating canvas from HTML...');
    // Generate canvas from HTML element
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: true,
      backgroundColor: '#ffffff'
    });
    
    console.log('Canvas created:', canvas.width, 'x', canvas.height);

    // Get canvas dimensions
    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    console.log('Converting canvas to image...');
    const imgData = canvas.toDataURL('image/png');
    console.log('Image data length:', imgData.length);
    
    console.log('Creating PDF...');
    // Create PDF
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    console.log('Adding image to PDF...');
    // Add image to PDF
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    
    console.log('Saving PDF...');
    // Download PDF
    pdf.save(filename);
    
    console.log('PDF generation completed successfully!');
  } catch (error) {
    console.error('Error generating PDF:', error);
    console.error('Error stack:', error.stack);
    throw error;
  }
};
