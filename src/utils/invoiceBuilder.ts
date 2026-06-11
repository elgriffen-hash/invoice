import { Invoice } from "../types";


const UPI_ID = "ganeshpandit1908-1@okicici";


const HTML_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>GP Studio Photography Invoice</title>

<style>

:root{
 --primary-color:#22313f;
 --accent-color:#f0932b;
 --text-color:#444444;
 --light-gray:#f8f9fa;
 --border-color:#e0e0e0;
}

body{
 font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;
 line-height:1.6;
 color:var(--text-color);
 margin:0;
 padding:30px;
 background-color:#eceff1;
}

.invoice-container{
 max-width:100%;
 margin:auto;
 background:#fff;
 padding:50px;
 box-shadow:0 10px 30px rgba(0,0,0,0.08);
 border-radius:12px;
 border-top:5px solid var(--accent-color);
}

header{
 display:flex;
 justify-content:space-between;
 margin-bottom:20px;
}

.company-branding h1{
 margin:0;
 color:var(--primary-color);
 font-size:2.5em;
}

.company-branding span{
 color:var(--accent-color);
 display:block;
 font-size:.45em;
 letter-spacing:2px;
}

.invoice-title h2{
 margin:0;
 font-size:2.5em;
 opacity:.4;
}

.info-grid{
 display:grid;
 grid-template-columns:repeat(3,1fr);
 gap:15px;
 margin-bottom:40px;
}

.info-box h3{
 font-size:.8em;
 color:var(--accent-color);
 text-transform:uppercase;
}

.info-box p{
 margin:3px 0;
 font-size:14px;
}

.table-container{
 margin-top:20px;
}

table{
 width:100%;
 border-collapse:separate;
 border-spacing:0 10px;
}

th{
 text-align:left;
 padding:10px;
 border-bottom:2px solid var(--border-color);
}

td{
 padding:15px;
 background:var(--light-gray);
}

.bottom-section{
 display:flex;
 justify-content:space-between;
 margin-top:30px;
}

.qr-code-placeholder{
 width:150px;
 height:150px;
 border:3px solid var(--accent-color);
 border-radius:6px;
 padding:5px;
}

.qr-code-placeholder img{
 width:100%;
 height:auto;
}

.pay-btn{
 display:inline-block;
 margin-top:10px;
 padding:8px 16px;
 font-size:13px;
 font-weight:600;
 color:#fff;
 background:#22313f;
 border-radius:6px;
 text-decoration:none;
}

.pay-btn:hover{
 background:#f0932b;
}

.totals-box{
 width:40%;
 text-align:right;
}

.totals-row{
 display:flex;
 justify-content:space-between;
 padding:10px 0;
}

.grand-total{
 font-size:1.6em;
 font-weight:800;
 border-top:3px solid var(--accent-color);
 padding-top:10px;
}

footer{
 margin-top:40px;
 text-align:center;
 font-size:.8em;
}

</style>
</head>

<body>

<div class="invoice-container">

<header>
<div class="company-branding">
<h1>GP STUDIO<span>Photography & Cinema</span></h1>
</div>

<div class="invoice-title">
<h2>Invoice</h2>
</div>
</header>

<section class="info-grid">

<div class="info-box">
<h3>From</h3>
<p><strong>GP Studio</strong></p>
<p>Chandrabhushan Complex</p>
<p>Titwala,421605</p>
<p>ganeshpandit1908@gmail.com</p>
</div>

<div class="info-box">
<h3>Bill To</h3>
<p><strong>{{CLIENT_NAME}}</strong></p>
<p>Phone: {{CLIENT_PHONE}}</p>
<p>Email: {{CLIENT_EMAIL}}</p>
<p>Location: {{CLIENT_LOCATION}}</p>
</div>

<div class="info-box" style="text-align:right">
<h3>Invoice Details</h3>
{{INVOICE_META}}
</div>

</section>

<section class="table-container">

<table>
<thead>
<tr>
<th>Description</th>
<th style="text-align:right">Amount</th>
</tr>
</thead>

<tbody>
{{EVENT_ROWS}}
</tbody>

</table>

</section>

<div class="bottom-section">

<div>

{{QR_BLOCK}}

</div>

<div class="totals-box">

<div class="totals-row">
<span>Subtotal:</span>
<span>{{SUBTOTAL}} ₹</span>
</div>

{{ADVANCE_ROW}}

<div class="totals-row grand-total">
<span>Total:</span>
<span>{{TOTAL}} ₹</span>
</div>
</div>
</div>
<section style="margin-top:30px">
<h4 style="color:#22313f;margin-bottom:8px;">Notes</h4>
<p style="font-size:13px;color:#555;line-height:1.6;">
📌 Orders are confirmed only upon receipt of an advance payment.<br>
📌 Please note that all advance payments are non-refundable.<br>
📌 Any additional time required beyond the original booking will be charged at ₹1,000 per hour.
</p>
</section>
<footer>
Thank you for your business | GP Studio | +91 93217 58868
</footer>

</div>

</body>
</html>
`;

const formatDate = (iso?: string) => {
  if (!iso) return "";
  const [y, m, d] = iso.split("T")[0].split("-");
  return `${d}/${m}/${y}`;
};

export const buildInvoiceHTML = (
  invoice: Invoice,
  mode: "invoice" | "quotation" = "invoice"
): string => {
  let html = HTML_TEMPLATE;

  html = html.replace("{{CLIENT_NAME}}", invoice.client?.name || "");
  html = html.replace("{{CLIENT_PHONE}}", invoice.client?.phone || "");
  html = html.replace("{{CLIENT_EMAIL}}", invoice.client?.email || "");
  html = html.replace("{{CLIENT_LOCATION}}", invoice.client?.location || "");

  let rowsHtml = "";

  invoice.events.forEach((event) => {
    rowsHtml += `
<tr>
<td>
<strong>${event.eventType}</strong>
<br/>
${event.services
        .map(
          (s) => `
<div style="display:flex;justify-content:space-between">
<span>• ${s.name}</span>
<span>${s.amount} ₹</span>
</div>
`
        )
        .join("")}
</td>

<td style="text-align:right;font-weight:bold">
${event.services.reduce((a, b) => a + b.amount, 0)} ₹
</td>

</tr>
`;
  });

  html = html.replace("{{EVENT_ROWS}}", rowsHtml);

  html = html.replace("{{SUBTOTAL}}", invoice.subtotal.toFixed(2));
  html = html.replace("{{TOTAL}}", invoice.total.toFixed(2));

  let advanceRow = "";

  if (invoice.client?.advance && invoice.client.advance > 0) {
    advanceRow = `
<div class="totals-row">
<span>Advance Paid:</span>
<span>- ${invoice.client.advance.toFixed(2)} ₹</span>
</div>
`;
  }

  html = html.replace("{{ADVANCE_ROW}}", advanceRow);

  const isQuotation = invoice.mode === "quotation";

  html = html.replace(
    "<h2>Invoice</h2>",
    `<h2>${isQuotation ? "Quotation" : "Invoice"}</h2>`
  );

  const invoiceMeta = isQuotation
    ? ""
    : `
<p>Invoice #: <strong>${invoice.id}</strong></p>
<p>Event Date: <strong>${formatDate(invoice.client?.eventDate)}</strong></p>
<p>Date Issued: <strong>${formatDate(invoice.client?.dateIssued)}</strong></p>
`;

  html = html.replace("{{INVOICE_META}}", invoiceMeta);

  const qrBlock = isQuotation
    ? ""
    : (() => {
      const amount = invoice.total.toFixed(2);

      const upiLink = `upi://pay?pa=${UPI_ID}&pn=GP%20Studio&am=${amount}&cu=INR`;

      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
        upiLink
      )}`;

      return `
<div style="text-align:center">

<div class="qr-code-placeholder">
<img src="${qrUrl}" />
</div>

<a href="${upiLink}" class="pay-btn">
Pay Now
</a>

<p style="font-size:11px;color:#666;margin-top:6px">
Scan QR or tap Pay Now
</p>

</div>
`;
    })();

  html = html.replace("{{QR_BLOCK}}", qrBlock);

  return html;
};