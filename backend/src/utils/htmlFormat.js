const amountToWords = require('./amountToWords')
const { formatDate } = require('./date')

exports.generateInvoiceHTML = (invoiceDetails) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Invoice</title>
</head>
<style>

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #eee;
    color: #222;
    font-size: 12px;
    padding: 20px;
}

.invoice {
    width: 210mm;
    min-height: 297mm;
    padding: 15mm;
    margin: auto;
    background: white;
}

/* Header */

.header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
}

.header h1 {
    font-size: 22px;
    margin-bottom: 8px;
}

.header p {
    margin-bottom: 5px;
    color: #555;
}

.invoice-title {
    text-align: right;
}

.invoice-title h2 {
    font-size: 20px;
    color: #222;
}

.invoice-title p {
    margin-top: 5px;
    font-size: 10px;
}

/* Invoice Details */

hr {
    border: none;
    border-top: 1px solid #aaa;
    margin: 15px 0;
}

.invoice-details {
    display: flex;
    justify-content: space-between;
    line-height: 1.8;
    margin-bottom: 20px;
}

/* Customer */

.customer-section {
    display: flex;
    gap: 20px;
    margin-bottom: 25px;
}

.customer-section > div {
    width: 50%;
    padding: 12px;
    border: 1px solid #ddd;
    line-height: 1.8;
}

h3 {
    font-size: 13px;
    margin-bottom: 8px;
}

/* Product Table */

.items {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 20px;
}

.items th,
.items td {
    border: 1px solid #ccc;
    padding: 10px 7px;
    text-align: left;
}

.items th {
    background: #f2f2f2;
    font-weight: bold;
}

.items td:nth-child(1),
.items td:nth-child(4),
.items td:nth-child(6) {
    text-align: center;
}

.items td:nth-child(5),
.items td:nth-child(7) {
    text-align: right;
}

/* Summary */

.summary {
    width: 45%;
    margin-left: auto;
}

.summary table {
    width: 100%;
    border-collapse: collapse;
}

.summary td {
    padding: 8px;
    border-bottom: 1px solid #ddd;
}

.summary td:last-child {
    text-align: right;
}

.grand-total {
    font-size: 14px;
    font-weight: bold;
    background: #f2f2f2;
}

/* Amount Words */

.amount-words {
    margin-top: 20px;
    padding: 12px;
    border: 1px solid #ddd;
}

/* Footer */

.footer {
    display: flex;
    justify-content: space-between;
    margin-top: 40px;
    border-top: 1px solid #ccc;
    padding-top: 15px;
    line-height: 1.8;
}

.signature {
    text-align: right;
}

/* A4 PDF */

@page {
    size: A4;
    margin: 0;
}

@media print {
    body {
        padding: 0;
        background: white;
    }

    .invoice {
        margin: 0;
        width: 210mm;
        min-height: 297mm;
        box-shadow: none;
    }
}

</style>
<body>

<div class="invoice">

    <!-- Header -->
    <div class="header">
        <div>
            <h1>ABC TECHNOLOGIES</h1>
            <p>123 Business Street, Pune, Maharashtra - 411001</p>
            <p>Email: abc@gmail.com | Phone: +91 9876543210</p>
        </div>

        <div class="invoice-title">
            <h2>TAX INVOICE</h2>
            <p>Original for Recipient</p>
        </div>
    </div>

    <hr>

    <!-- Invoice Details -->
    <div class="invoice-details">
        <div>
            <p><strong>Invoice No:</strong>${invoiceDetails.invoice.id}</p>
            <p><strong>Invoice Date:</strong>${formatDate(invoiceDetails.invoice.createdAt)}</p>
        </div>
    </div>

    <!-- Customer Details -->
    <div class="customer-section">
        <div>
            <h3>Bill To</h3>
            <p><strong>Customer Name:</strong>${invoiceDetails.customer.name}</p>
            <p><strong>Phone:</strong>+91 ${invoiceDetails.customer.phone}</p>
        </div>
    </div>

    <!-- Products Table -->
    <table class="items">
        <thead>
            <tr>
                <th>#</th>
                <th>Description</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>Discounted Rate</th>
                <th>GST</th>
                <th>Amount</th>
                <th>Discounted Amount</th>
            </tr>
        </thead>

        <tbody>
            ${invoiceDetails.invoiceItems.map(
                (item, index) =>
                    `<tr>
                <td>${index + 1}</td>
                <td>${item.product.name}</td>
                <td>${item.quantity}</td>
                <td>${item.product.unit_price}</td>
                <td>${item.product.discounted_unit_price}</td>
                <td>${item.product.tax_rate}%</td>
                <td>${item.price}</td>
                <td>${item.discounted_price}</td>
            </tr>`,
            )}
        </tbody>
    </table>

    <!-- Amount Summary -->
    <div class="summary">
        <table>
            <tr>
                <td>Subtotal</td>
                <td>₹${invoiceDetails.invoice.sub_total}</td>
            </tr>
            <tr>
                <td>Discount</td>
                <td>₹${invoiceDetails.invoice.discount}</td>
            </tr>
            <tr>
                <td>Tax</td>
                <td>₹${invoiceDetails.invoice.tax_amount}</td>
            </tr>
            <tr class="grand-total">
                <td>Total Amount</td>
                <td>₹${invoiceDetails.invoice.total_amount}</td>
            </tr>
        </table>
    </div>

    <div class="amount-words">
        <strong>Amount in Words:</strong>
        ${amountToWords(invoiceDetails.invoice.total_amount)}
    </div>

    <!-- Footer -->
    <div class="footer">
        <div>
            <h3>Terms & Conditions</h3>
            <p>1. Goods once sold will not be returned.</p>
            <p>2. Payment should be made within the due date.</p>
        </div>

        <div class="signature">
            <p>For ABC TECHNOLOGIES</p>
            <br><br><br>
            <strong>Authorized Signature</strong>
        </div>
    </div>

</div>

</body>
</html>
`
}
