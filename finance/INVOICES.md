# Invoices: "Be Carrot Social Media Invoice" sheet

Sheet id `11Pj5_D0I5sVUa5m6ZCKVbFoTGElyfcOZLPnVZhHP-Og`. **One tab per invoice**, named "<Client> <Month> <Year>"
("Capital Hyundai October 2026"). The month's current invoices are visible; older ones are hidden, never deleted.
Every tab is a printable invoice (gridlines off, columns B:G, merged cells), copied from the client's previous tab.

## Layout of an invoice tab

| Cells | Content |
|---|---|
| B3:B6 | Be Carrot, address, phone (fixed) |
| B8, B9 | "Invoice", "Submitted on DD/MM/YYYY" (text): the last day of the month billed |
| B12, B13 | Client legal name, client GST number ("GST: ...") |
| D12, D13 | "Be Carrot", Be Carrot GST number (fixed) |
| F12 | Invoice number (a number) |
| D15, F15 | Project name; due date (a date): the last day of the next month (one-offs sometimes the 15th) |
| row 18 | Description / Qty / Rate / Total price headers |
| B19 down | One line per item: B description, E qty, F rate, G `=E*F` |
| after items | Subtotal `=sum(G19:G..)`, tax line(s), total `=sum(subtotal, taxes)` |
| bottom left | "Amount to be paid to:" Be Carrot's Yes Bank account (fixed text) |

The tax block moves down when there are more items, so read the tab before changing it.

## Rules

- **Invoice numbers are one running sequence across all clients**: 1 (April 2025) to 96 (Phytron, November
  2026). The next invoice is **97**. Two tabs share #84 (MR Hyundai August 2026 and Cynor August 2026); an
  amendment keeps the original number ("Amendment Capital Hyundai October", #26).
- **Tax depends on the client's state** (first two digits of its GST number; Be Carrot is 09, Uttar Pradesh):
  - 09 (UP): two lines, "Tax (9% CGST)" and "Tax (9% SGST)", each `=subtotal*9%`. MR Hyundai, Capital Hyundai,
    Magan Motors, Kaveri, Radhika Enterprises, Cynor (UP), Shree Shyam Ji, Jai Kumar Arun Kumar, Kalyan Sales.
  - Any other state (06 Haryana, 07 Delhi, 29 Karnataka): one line, "Tax (18% GST)", `=subtotal*18%`.
    TROB (Dee Emm Mahindra), Phytron, Magan Wheels, E-Next (Citroen), Black Orange, Cynor (Haryana), Twins.
- **Non-GST invoices** ("Kaveri Non GST September Invoice", "Gaadi Portal Non GST Invoice") have no tax, are payable
  to Jiteshwari personally, and use their own small numbering (1, 2).
- Arav Mahindra and Dee Emm Hyundai are not billed in this sheet (they are billed without GST).

## Monthly retainers (latest invoices)

| Client (legal name) | Tab name | Item | Subtotal |
|---|---|---|---|
| M.R. Deeksha Associates Pvt Ltd | MR Hyundai | Social Media Retainer Showroom & Service - <Month> | 35,000 |
| TROB Auto India Pvt Ltd | Dee Emm Mahindra | Social Media Retainer Dee Emm Mahindra - <Month> (+ Car&Bike line, now ₹0) | 35,000 |
| Capital Automotives Pvt Ltd | Capital Hyundai | Capital Hyundai Digital Marketing - <Month> | 33,000 (50,000 until Aug 2026) |
| Radhika Enterprises | Radhika Enterprises | Social Media Management - <Month> | 5,000 (pays as "Sunita Jaina") |

Extra shoots and edits are added as their own lines ("Dandiya Night Shoot - 19th October", ₹6,000).

## How it connects to the Freelance Payment sheet

The billing table in each month tab of the Freelance Payment sheet (see `README.md`) mirrors these invoices:
`retainer` = the invoice subtotal, `Final Payment + GST` = the invoice total (the sheet recomputes it as
retainer x 1.18). Client payments in the Be Carrot bank statement are matched to invoice totals (Capital Hyundai
pays less 1% TDS).

## Making next month's invoice

1. Duplicate the client's latest tab (`duplicateSheet`), name it "<Client> <Month> <Year>".
2. F12 = next invoice number; B9 "Submitted on <last day of month>"; F15 = last day of next month.
3. Update the month in each description; add or remove extra-shoot lines; check the subtotal range covers every
   item line and the tax lines match the client's state.
4. Hide the previous month's tab. Read the tab back and check the total.
5. Write the subtotal into that month's billing table in the Freelance Payment sheet.
