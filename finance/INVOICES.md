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
  2026). The next invoice is **101** (November 2026: #97 MR Hyundai, #98 Dee Emm Mahindra, #99 Capital Hyundai, #100 Radhika, all dated 30/11/2026). Two tabs share #84 (MR Hyundai August 2026 and Cynor August 2026); an
  amendment keeps the original number ("Amendment Capital Hyundai October", #26).
- **Tax depends on the client's state** (first two digits of its GST number; Be Carrot is 09, Uttar Pradesh):
  - 09 (UP): two lines, "Tax (9% CGST)" and "Tax (9% SGST)", each `=subtotal*9%`. MR Hyundai, Capital Hyundai,
    Magan Motors, Kaveri, Radhika Enterprises, Cynor (UP), Shree Shyam Ji, Jai Kumar Arun Kumar, Kalyan Sales.
  - Any other state (06 Haryana, 07 Delhi, 29 Karnataka): one line, "Tax (18% GST)", `=subtotal*18%`.
    TROB (Dee Emm Mahindra), Phytron, Magan Wheels, E-Next (Citroen), Black Orange, Cynor (Haryana), Twins.
- **Non-GST invoices** ("Kaveri Non GST September Invoice", "Gaadi Portal Non GST Invoice") have no tax, are payable
  to Jiteshwari personally, and use their own small numbering (1, 2).
- Arav Mahindra and Dee Emm Hyundai are not billed in this sheet. They get **non-GST bills** made in a separate
  invoice tool: heading "Prabhjyot Singh Social Media", one number sequence per client (Dee Emm Hyundai reached #6
  and Arav (bill to "APMP Motors") #1 for September 2026), dated the 1st of the next month, "Payment Terms: 30 Days",
  due the last day of that month, "PO Number: 1", "Tax (0%)", payable to Jiteshwari Bhura's bank account (details on
  the old bills). Items: "Social Media Services For The Month Of <Month Year>" (Dee Emm Hyundai) or "Monthly Retainer
  for Social Media ( <Month Year> )" plus extra shoots (Arav). Confirm the amounts with the user before raising. From November 2026 these are made as tabs in this workbook ("Dee Emm Hyundai Non GST
  November 2026", "Mahindra Arav Non GST November 2026"), copied from the previous month's non-GST tab: dated the 1st
  ("Submitted on 01/12/2026"), due the last day of that month, 0% tax. Next numbers: Dee Emm Hyundai #8, Arav #3.

## MR Hyundai ad spends (separate bill, payable to Prabh)

Prabh tops up MR Hyundai's Meta ad account and bills MR Hyundai for it separately, made in the same outside invoice
tool as the non-GST bills: title "MR Hyundai Ad Spends Invoice", from "Prabhjyot Singh", bill to "MR Hyundai Shalimar
Garden", own numbering, dated the 1st, 30 days, PO Number 1, Tax (0%), one line per month ("Meta Ad Spends
<Month> 2026"), payable to Prabh's own account. An unpaid bill's months are carried into the next one.
#1 (1 Nov 2026) = August-October; #2 (1 Dec 2026) = August-November, ₹6,286.14, made in this workbook as the tab
"MR Hyundai Ad Spends November 2026" (copied from a non-GST tab; payable to Prabh). Make the next one the same way:
copy the tab, add the new month's line, keep unpaid months, raise the number. The month's figure comes from the user.

## Monthly retainers (latest invoices)

| Client (legal name) | Tab name | Item | Subtotal |
|---|---|---|---|
| M.R. Deeksha Associates Pvt Ltd | MR Hyundai | Social Media Retainer Showroom & Service - <Month> | 35,000 |
| TROB Auto India Pvt Ltd | Dee Emm Mahindra | Social Media Retainer Dee Emm Mahindra - <Month> (+ Car&Bike line, now ₹0) | 35,000 |
| Capital Automotives Pvt Ltd | Capital Hyundai | Capital Hyundai Digital Marketing - <Month> | 33,000 (50,000 until Aug 2026) |
| Radhika Enterprises | Radhika Enterprises | Social Media Management - <Month> | 5,000 (pays as "Sunita Jaina") |

Extra shoots and edits are added as their own lines ("Dandiya Night Shoot - 19th October", ₹6,000).

## The billing cycle, end to end (learned from Dec 2023 - Nov 2026)

1. **During the month:** shoots happen; each is noted in the finance month tab (Shoot Date, M:N). An extra shoot
   for a retainer client becomes an extra invoice line at month end ("Dandiya Night Shoot - 19th October" ₹6,000).
2. **Last day of the month:** one invoice per GST client in this workbook, dated that day (until early 2026 they
   were dated the 1st of the next month, which is why the finance tab still says "Bill Raised On 1st").
3. **Same time, finance sheet:** the month tab's billing table gets one row per client: `retainer` = invoice
   subtotal, `Final Payment + GST` = subtotal x 1.18 (GST clients) or = retainer (Arav, Dee Emm Hyundai), Status
   `Not Rec`. One-off jobs get their own row.
4. **Payment:** GST clients pay Be Carrot's Yes Bank account by NEFT or cheque, usually within 2-6 weeks, **less TDS**:
   | Client | TDS | Example |
   |---|---|---|
   | TROB (Dee Emm Mahindra) | 10% of subtotal | Sept #90: 41,300 billed, 37,800 received |
   | Cynor | 10% | June #72: 70,800 billed, 64,800 received in two parts |
   | Capital Hyundai | 1% | Sept #91: 38,940 billed, 38,610 received |
   | MR Hyundai | 1%, pays several months by one cheque | Jun+Jul+Aug: 1,23,900 billed, 1,22,850 cheque on 2 Sep 2026 |
   | Radhika ("Sunita Jaina"), Jai Kumar, Shree Shyam, Kalyan, Black Orange | none | 5,900 / 23,600 / 8,260 in full |
   Arav Mahindra and Dee Emm Hyundai pay without GST and not into the Yes Bank account; their money goes to the
   partners and is used for the partner settlement ("Settle from Dee Emm Hyundai and Arav invoices", June/July 2026).
5. **On receipt:** Status -> `Rec`; whatever was paid out of that money to a partner goes in `paid to prabh / jiti /
   carrot`.
6. **GST:** paid to the government the next month, as "GST Payment" in Carrot's expenses (e.g. 17,906 on 18 Aug 2026
   for the July bills).
7. **Settlement:** profit = received - all three partners' expenses, split in three; each partner gets the share plus
   their own expenses minus what they already withdrew.

Not tracked anywhere yet: the TDS that clients keep back (Be Carrot can claim it against income tax, so the CA needs
it), and client ad spends paid by Prabh (MR Hyundai fb funds) which were billed back as an invoice line until
mid-2025 and are not billed now.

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
5. Write the subtotal into that month's billing table in the Freelance Payment sheet (`retainer`), and in its
   "Invoice raised" column (M, from November 2026) write "GST #<n>, <date>" (or "Non-GST #<n>, <date>"); fill the
   row light green so it shows which bills are out. Confirm the client and amount with the user first.
