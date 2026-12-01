// Unicode CLDR 48.2 regular region identifiers (257 entries); Unicode-3.0, see LICENSE-UNICODE.
// Includes current territories and CLDR exceptional region codes such as XK; no pseudo/deprecated codes.
// Source: https://github.com/unicode-org/cldr/blob/release-48-2/common/validity/region.xml
const names=new Intl.DisplayNames(['en'],{type:'region',fallback:'none'});
const regionData='AC~G AI AL~M AO AQ~U AW~X AZ BA~B BD~J BL~O BQ~T BV~W BY~Z CA CC~D CF~I CK~R CU~Z DE DG DJ~K DM DO DZ EA EC EE EG~H ER~T FI~K FM FO FR GA~B GD~I GL~N GP~U GW GY HK HM~N HR HT~U IC~E IL~O IQ~T JE JM JO~P KE KG~I KM~N KP KR KW KY~Z LA~C LI LK LR~V LY MA MC~H MK~Z NA NC NE~G NI NL NO~P NR NU NZ OM PA PE~H PK~N PR~T PW PY QA RE RO RS RU RW SA~E SG~O SR~T SV SX~Z TA TC~D TF~H TJ~O TR TT TV~W TZ UA UG UM US UY~Z VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW';
export const countryCodes=regionData.split(' ').flatMap(token=>{const [first,last]=token.split('~');return last?Array.from({length:last.charCodeAt(0)-first.charCodeAt(1)+1},(_,i)=>first[0]+String.fromCharCode(first.charCodeAt(1)+i)):[first];});
// Recover old drafts that used a CLDR alias; the calculation engine still rejects these codes.
export const knownLegacyRegion=c=>typeof c==='string'&&/^[A-Z]{2}$/.test(c)&&!['ZZ','AA','EU','UN'].includes(c)&&!!names.of(c);
export const currencyCodes=typeof Intl.supportedValuesOf==='function'?Intl.supportedValuesOf('currency'):['AED','EUR','GBP','INR','USD'];
export const validCountry=c=>countryCodes.includes(c);
export const validCurrency=c=>currencyCodes.includes(c);
export const currencyDigits=c=>validCurrency(c)?new Intl.NumberFormat('en',{style:'currency',currency:c}).resolvedOptions().maximumFractionDigits:2;
