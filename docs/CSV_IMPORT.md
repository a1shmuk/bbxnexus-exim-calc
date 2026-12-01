# Item-list CSV import

CSV import creates a **new partial worldwide-manual draft**. It is not a complete quotation backup: costs, customs, FX, evidence, financing and payment assumptions require review and entry. Use JSON to exchange a complete quotation. Cost-sheet CSV reports are not accepted as item lists. Existing unsaved changes require confirmation before replacement.

Use UTF-8 and the exact header below in this order, followed by 1–50 item rows. All rows must use the same distinct supported two-letter dispatch and destination country or region codes and the same three-letter reporting currency. Country and currency codes must be supported by the local registry. Supported units are `kg`, `tonne`, `piece` and `carton`. Numeric values use a period as decimal separator and no thousands separators; blank numeric cells remain unknown.

```csv
dispatch,destination,reportingCurrency,description,origin,unit,quantity,saleable,invoiced,supplierRate,supplierCurrency
US,GB,GBP,"Fictional, bolts",US,piece,10,9,9,3,USD
```

Maximum file size is 1 MiB and cells are limited to 500 characters. Commas and double quotes can be escaped using ordinary CSV double quoting; embedded line breaks and control characters are rejected. Formula-like descriptions are rejected. Validation occurs before the current draft is replaced. No tariff, tax, rate, or preferential treatment is inferred.
