export function printReceipt(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const content = el.innerHTML;
  const win = window.open("", "_blank", "width=480,height=700");
  win.document.write(`
    <html>
      <head>
        <title>Receipt</title>
        <style>
          body { font-family: sans-serif; padding: 24px; font-size: 14px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { text-align: left; padding: 4px 6px; border-bottom: 1px solid #eee; }
          .total { font-weight: bold; font-size: 1.1rem; margin-top: 12px; }
        </style>
      </head>
      <body>${content}</body>
    </html>
  `);
  win.document.close();
  win.focus();
  win.print();
  win.close();
}
