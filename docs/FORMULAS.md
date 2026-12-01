# BBXNexus EXIM Calc — calculation conventions and fictional examples

Let Qp = purchased quantity, Qs = saleable quantity, Qi = invoiced quantity, S = supplier rate per purchased unit and F = commercial FX (report currency / source currency). Quantities are in the item's declared unit.

- Purchase cost = Qp × S × F.
- Charge = entered amount × chosen quantity (or 1 for a shipment) × commercial FX. Shared shipment charge share = charge × item weight / sum of all item weights.
- Seller quote-scope cost C = purchase cost + seller-paid included costs. Separate seller reimbursement R = seller-paid outside-quote costs. Seller total outlay = C + R. Seller break-even within named quote scope = C; break-even including reimbursed amounts = C + R.
- Markup m (decimal): seller quote P = C × (1 + m). Margin g (decimal): P = C / (1 − g), g < 1. Equivalent margin = m/(1+m), markup = g/(1−g). Profit on the quote scope = P − C.
- For UAE import, customs value V (AED) = manual declared value × customs FX, or P × customs FX + explicit AED adjustment. This is a modelling choice, not an official valuation determination.
- Duty D = V × user-entered duty rate. Import tax base T = V + optional duty inclusion + explicit tax adjustment. Import tax I = T × user-entered tax rate. D and I are gross amounts, not net of any tax recovery.
- For non-DDP UAE cases, buyer direct B = buyer-paid charges + (D + I) × commercial payment FX. Buyer landed L = P + R + B. No duplicate quote inclusion. Compute line-level totals and sum across shipment; do not divide a mixed-unit shipment by aggregate quantities.
- Per invoiced unit = total/Qi; per saleable unit = total/Qs. Display rounds to the currency's CLDR minor-unit precision; internal calculations are exact. A known subtotal with missing cost is partial, not an assertion the missing charge equals zero.
- Reverse supplier ceiling: vary only one supplier rate in integer minor units, holding other suppliers, allocation weights, explicit costs and rates constant. For a quote cap choose P; landed cap choose L. A unit cap applies to the selected item, a shipment cap to all items. Binary search the largest rate whose exact cost is ≤ cap. In a simple one-item quote-cap markup case, S_max = floor_minor((cap × Qi/(1+m) − other quote-scope costs)/(Qp × F)). Margin mode replace division by (1+m) with multiplication by (1−g). A landed cap cannot be substituted as P. Manual customs value is fixed in the inverse scenario; quote-linked values vary. The next minor-unit rate must exceed the cap. If the zero-supplier-rate cost is already above the cap, infeasible.

## Fictional machine parts — FCA Mumbai

100 pieces × INR 800 = INR 80,000. Seller packing 4,000, handling 1,000, inland 3,000, export clearance 2,000, bank fee 500. C = INR 90,500, P at 10% markup = INR 99,550 (995.50/piece). Buyer costs: freight USD 300 × 84, insurance AED 30 × 23, destination handling AED 100 × 23, delivery AED 120 × 23. Fictional customs FX 0.043 AED per INR, AED adjustment 400; V = AED 4,680.65. Fictional duty 4%, tax 6% on V + duty: D ≈ AED 187.23, T ≈ AED 4,867.88, I ≈ AED 292.07. Commercial payment FX 23 INR/AED. L ≈ INR 141,523.87 (1,415.24/piece). Buyer seller-quote cap INR 1,100/piece gives supplier max INR 895.00/piece.

## Fictional textile — EXW Surat

1,000 kg × INR 150; saleable and invoiced 980 kg. Seller packing 3,000. C = INR 153,000, P = INR 168,300 at 10% markup; P ≈ INR 171.73/kg. With fictional buyer logistics and tax assumptions from the fixture, L ≈ INR 237,086.43. Quote cap INR 180/kg gives supplier max INR 157.36/kg.

## Required fictional agricultural fixture — FCA Mumbai

5,000 kg × INR 20 + INR 25,000 seller other costs = INR 125,000. Saleable and invoiced 4,750 kg. Break-even 125,000/4,750 ≈ INR 26.32/kg. 10% markup P = INR 137,500; P/Qi ≈ INR 28.95/kg. Quote-scope cap INR 30/kg: (30×4,750/1.10−25,000)/5,000 = 20.90909…; **floor to INR 20.90/kg**, not 20.91. Buyer-landed result includes additional fictional logistics and taxes and is not used for this ceiling.

All demo numbers are fabricated, not market data, broker quotes or applicable rates. Use exact shipment total for decisions and confirm legally required rounding on actual invoices and customs entries.

## v0.2 additions

The UAE formula above still applies for buyer-paid import taxes. For DDP the independent manual customs value is required: add converted gross import duty and taxes to C **before** markup/margin; do not add them to B. Buyer landed = quote + reimbursements + buyer direct costs. DPU includes seller unloading; suggested allocations are contract-dependent. No automatic insurance premium or freight rates.

### Fictional reverse corridor — UAE to India electronics

100 pieces × AED 35 × INR 23/AED = INR 80,500. Seller other costs INR 10,500; break-even INR 91,000, quote INR 100,100 (10% markup). Illustrative declared value INR 100,000; BCD 10% = INR 10,000; SWS 10% of BCD = INR 1,000; other duties = 0; IGST base INR 111,000; IGST 18% = INR 19,980; additional cess = 0. Total taxes INR 30,980; other buyer costs INR 30,950; landed INR 162,030. All rates fictional, not an Indian tariff determination.

### Payment terms

First round the shipment quote to minor units. Allocate this total by the installment percentages, floor each share to minor units, then distribute remaining units by descending fractional remainder, with ties in schedule order. Percentages must total 100. The displayed installments therefore sum to the rounded quote; the cost engine retains the exact quote. Day 0 = shipment. Explicit manual finance cost = principal × annual percentage × days / 36,500 (365-day simple interest). Seller finance is in C, buyer finance in B. Principal is independent of quote and held fixed in reverse calculations; use actual funding requirements and do not duplicate bank interest. Example: INR 73,000 × 10% × 60/365 = INR 1,200. On machine example seller-funded, C = 91,700, quote = 100,870, 30% advance = 30,261, 70% balance = 70,609. Interest is not automatically inferred from any payment method. No automatic loan amortization, discounting or guarantee.
## Development continuation: manual worldwide customs and dated cash flows

For generic mode, the user supplies duty and import tax as absolute amounts in a selected currency. Their sum is converted using the user-entered commercial FX. Under DDP, this amount is added once to seller cost; for other terms it is a buyer direct cost. A missing amount or its status remains incomplete. This is not an inferred customs valuation or statutory rate.

For dated financing, sort explicit drawdown and repayment events by date, maintain the outstanding principal, and sum `principal × annual rate / 100 × actual days / basis` for each interval until the user-specified end date. Basis is 365 or 360 as selected. Repayment cannot exceed outstanding principal. The funding schedule is an independent assumption; it is not inferred from payment milestones. Due dates are derived from the optional shipment date and explicit signed milestone offsets. Check actual bank conventions and contract terms.
## Phase 3 fictional reference calculations

These arithmetic examples are fictional and do not imply actual rates or legal applicability. Currency conversion below is an assumed two reporting units per destination-currency unit.

- UK, Germany, Saudi Arabia or Australia, only for the documented ordinary-case basis: customs value 1,000 + entered customs duty 100 + other applicable import duty/tax 50 + eligible incidental expense 20 = tax base 1,170; at the fictional 10% rate, import VAT/GST = 117. The payable duty/tax amount is 100 + 50 + 117 = 267, or 534 reporting units. The 20 expense affects the tax base only and must be recorded separately once if payable.
- China, with entered import consumption tax 50: value 1,000 + customs duty 100 + consumption tax 50 = VAT base 1,150; fictional 10% VAT = 115; duty and taxes total 265, or 530 reporting units.
- USA, only for an ad valorem duty scenario: value 1,000 × fictional 5% = duty 50. With separately entered other taxes/fees 50, total is 100, or 200 reporting units. No general US import VAT or sales tax is inferred.
- Singapore: entered customs value or last selling price 1,000 plus entered duties 200 = GST base 1,200. At fictional 9%, GST is 108 and duty plus GST is 308, or 616 reporting units.

Each basis is subject to jurisdiction-specific exceptions in [COUNTRY_SUPPORT.md](COUNTRY_SUPPORT.md). Do not use the inputs above as actual rates.

- Mixed fictional shipment: item A is 10 kg × INR 100 = 1,000 and item B is 20 pieces × INR 50 = 1,000. A shared seller charge of INR 300 allocated with weights 1:2 contributes INR 100 and INR 200 respectively. Break-even costs are 1,100 and 1,200; at 10% markup the quotes are INR 1,210 and INR 1,320, totaling INR 2,530. Units are not aggregated.

China: for the limited model, entered CNY customs value, customs duty and consumption tax must be in whole fen. Calculated import VAT is rounded half-up to fen before commercial FX conversion, following GACC Order 272, effective 2024-12-01. Other jurisdictions require independent confirmation of statutory rounding and are not represented as fully qualified.

India: the BCD-only SWS calculation is a limited estimate. When other duties are entered, the calculator requires an independently assessed SWS amount or an explicit not-applicable status. Until then the known BCD-only subtotal may be displayed, but the result remains incomplete. A supplied SWS amount overrides the BCD-rate estimate and must not be duplicated in other duties. The user must determine which duties are included in the statutory SWS base and check applicable exemptions; see the [CBIC circular](https://www.cbic.gov.in/resources/htdocs-cbec/social_welfare_surcharge_levy.pdf).

UAE: when both VAT and customs duty are positive, selecting a value-only VAT base leaves the estimate incomplete; choose the value-plus-duty basis and include any other applicable tax-base components separately without double counting. The user must assess excise, exemptions, recovery, valuation and applicable rates; see [UAE Federal Tax Authority import guidance](https://tax.gov.ae/DownloadOpenTextFile?fileUrl=en%2FVAT_VAT_Guides%2FVAT+Importer+Guide+Registered+and+Non-registered%2FVAT_Importers_User_Guide_English_V6.0_03_01_2022_EN.pdf).
