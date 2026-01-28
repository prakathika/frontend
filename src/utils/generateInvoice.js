import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateInvoice = (project) => {
    try {
        const doc = new jsPDF();

        // Brand Colors
        const primaryDark = [26, 29, 33]; // #1A1D21 (Dark Charcoal)
        const accentLime = [214, 243, 46]; // #D6F32E (Lime Green)

        // -- HEADER --
        doc.setFillColor(primaryDark[0], primaryDark[1], primaryDark[2]);
        doc.rect(0, 0, 210, 50, 'F');

        // Logo image handling (if available in public, we can't easily fetch it here without data URL, 
        // so we use the brand text which looks premium)
        doc.setTextColor(accentLime[0], accentLime[1], accentLime[2]);
        doc.setFontSize(28);
        doc.setFont('helvetica', 'bold');
        doc.text('XARLEX.', 15, 30);

        doc.setFontSize(10);
        doc.setTextColor(200, 200, 200);
        doc.setFont('helvetica', 'normal');
        doc.text('FINANCIAL INTELLIGENCE HUB', 15, 38);

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.text('INVOICE', 195, 30, { align: 'right' });

        // -- CLIENT & PROJECT INFO --
        let yPos = 70;

        // Bill To Section
        doc.setTextColor(primaryDark[0], primaryDark[1], primaryDark[2]);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text('INVOICE TO:', 15, yPos);

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text(project.clientName || 'Valued Client', 15, yPos + 8);

        // Meta Info (Right side)
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text('INVOICE NO:', 140, yPos);
        doc.setFont('helvetica', 'normal');
        doc.text(`INV-${project._id ? project._id.slice(-6).toUpperCase() : '001'}`, 195, yPos, { align: 'right' });

        doc.setFont('helvetica', 'bold');
        doc.text('DATE:', 140, yPos + 8);
        doc.setFont('helvetica', 'normal');
        doc.text(new Date().toLocaleDateString('en-GB'), 195, yPos + 8, { align: 'right' });

        // Project Summary
        yPos += 30;
        doc.setFillColor(243, 245, 247); // Light Grey BG
        doc.rect(15, yPos, 180, 25, 'F');

        doc.setTextColor(primaryDark[0], primaryDark[1], primaryDark[2]);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text('PROJECT NAME / SERVICE', 25, yPos + 10);
        doc.setFont('helvetica', 'normal');
        doc.text(project.projectName || 'Dev Services', 25, yPos + 18);

        doc.setFont('helvetica', 'bold');
        doc.text('PAYMENT METHOD', 130, yPos + 10);
        doc.setFont('helvetica', 'normal');
        doc.text(project.paymentMethod || 'Bank Transfer', 130, yPos + 18);

        // -- TABLE --
        yPos += 40;
        autoTable(doc, {
            startY: yPos,
            head: [['Description', 'Unit Price', 'Action', 'Total Amount']],
            body: [
                [
                    `Software Development & Financial Portal Setup\n(${project.projectName})`,
                    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(project.totalAmount),
                    '1',
                    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(project.totalAmount)
                ]
            ],
            theme: 'striped',
            headStyles: {
                fillColor: primaryDark,
                textColor: accentLime,
                fontStyle: 'bold',
                halign: 'left'
            },
            styles: {
                fontSize: 10,
                cellPadding: 8,
                overflow: 'linebreak'
            },
            columnStyles: {
                3: { halign: 'right', fontStyle: 'bold' }
            }
        });

        const finalY = doc.lastAutoTable.finalY + 15;

        // -- SUMMARY --
        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.text('Subtotal:', 140, finalY);
        doc.text(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(project.totalAmount), 195, finalY, { align: 'right' });

        doc.text('Amount Received:', 140, finalY + 8);
        doc.text(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(project.amountReceived || 0), 195, finalY + 8, { align: 'right' });

        doc.setDrawColor(primaryDark[0], primaryDark[1], primaryDark[2]);
        doc.setLineWidth(0.5);
        doc.line(140, finalY + 12, 195, finalY + 12);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(13);
        doc.text('Total Balance Due:', 140, finalY + 20);

        const balance = (project.totalAmount - (project.amountReceived || 0));
        if (balance > 0) doc.setTextColor(239, 68, 68); // Red
        else doc.setTextColor(16, 185, 129); // Green

        doc.text(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(balance), 195, finalY + 20, { align: 'right' });

        // -- FOOTER --
        const pageHeight = doc.internal.pageSize.height;

        // Banner line at bottom
        doc.setFillColor(primaryDark[0], primaryDark[1], primaryDark[2]);
        doc.rect(0, pageHeight - 30, 210, 30, 'F');

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text('If you have any questions about this invoice, please contact us.', 105, pageHeight - 18, { align: 'center' });

        doc.setTextColor(accentLime[0], accentLime[1], accentLime[2]);
        doc.setFont('helvetica', 'bold');
        doc.text('Thank you for your business!', 105, pageHeight - 12, { align: 'center' });

        // Save
        doc.save(`Xarlex_Invoice_${project.clientName.replace(/\s+/g, '_')}.pdf`);
        return true;
    } catch (error) {
        console.error("PDF Error:", error);
        alert("Invoice generation failed.");
    }
};
