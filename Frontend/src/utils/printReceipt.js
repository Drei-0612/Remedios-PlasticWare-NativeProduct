export function printReceipt(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;

  // Clone and strip action buttons so they don't appear on the printed receipt
  const clone = el.cloneNode(true);
  clone.querySelectorAll("button, .form-footer, .modal-footer").forEach((n) => n.remove());

  const win = window.open("", "_blank", "width=600,height=800");
  win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Receipt</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      font-size: 13px;
      color: #111;
      background: #f5f5f5;
      padding: 32px 24px;
    }

    /* ── receipt card ── */
    .receipt-panel {
      max-width: 420px;
      margin: 0 auto;
      background: #fff;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 28px 32px 24px;
      box-shadow: 0 2px 12px rgba(0,0,0,.10);
    }

    /* store header */
    .receipt-store {
      text-align: center;
      margin-bottom: 14px;
    }
    .receipt-store strong {
      display: block;
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 1px;
      color: #1a1a1a;
    }
    .receipt-store span {
      display: block;
      font-size: 11px;
      color: #666;
      margin-top: 2px;
    }

    hr, .receipt-divider {
      border: none;
      border-top: 1px dashed #bbb;
      margin: 12px 0;
    }

    /* meta key-value pairs */
    .meta {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 4px 12px;
      font-size: 12px;
      margin-bottom: 14px;
    }
    .meta dt { color: #666; font-weight: 500; white-space: nowrap; }
    .meta dd { color: #111; font-weight: 500; }
    .meta dd strong { font-weight: 700; }
    .meta .muted { color: #888; font-size: 11px; }

    /* badge */
    .badge {
      display: inline-block;
      padding: 1px 8px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
    }
    .badge.low  { background: #fff3e0; color: #a8691a; }
    .badge.in   { background: #e6f4ea; color: #2f7d4f; }
    .badge.out  { background: #fce8e6; color: #b3342b; }

    /* items table */
    .detail-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12.5px;
      margin-bottom: 10px;
    }
    .detail-table thead tr {
      border-bottom: 2px solid #333;
    }
    .detail-table th {
      padding: 6px 4px;
      font-weight: 700;
      font-size: 11px;
      text-transform: uppercase;
      color: #444;
    }
    .detail-table td {
      padding: 6px 4px;
      border-bottom: 1px solid #eee;
      vertical-align: top;
    }
    .detail-table tbody tr:last-child td {
      border-bottom: none;
    }

    /* totals */
    .total {
      text-align: right;
      font-size: 15px;
      font-weight: 700;
      margin: 10px 0 6px;
      padding-top: 8px;
      border-top: 2px solid #333;
      color: #111;
    }

    .receipt-thanks {
      text-align: center;
      font-size: 11.5px;
      color: #666;
      margin-top: 14px;
      padding-top: 10px;
      border-top: 1px dashed #bbb;
    }

    @media print {
      body { background: #fff; padding: 0; }
      .receipt-panel { border: none; box-shadow: none; border-radius: 0; }
    }
  </style>
</head>
<body>
  ${clone.outerHTML}
</body>
</html>`);
  win.document.close();
  win.focus();
  // Small delay so styles render before the print dialog opens
  setTimeout(() => win.print(), 500);
}
