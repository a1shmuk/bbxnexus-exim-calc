// Limited Singapore import GST estimate, using user-confirmed customs value or
// last selling price, all duties payable and GST rate. No rates are embedded.
// Source: https://www.customs.gov.sg/doing-business/valuation-duties-and-fees/goods-and-services-tax-gst/
export function singaporeImportGst(value,duty,rate){
 const taxBase=value&&duty?value.add(duty):null;
 return {taxBase,tax:taxBase&&rate?taxBase.mul(rate).div('100'):null};
}
