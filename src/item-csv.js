import {blankModel,blankItem} from './examples.js';
import {validateQuoteModel} from './quotes.js';
import {validCountry,validCurrency} from './registry.js';
import {units} from './rules.js';
// Strict item-list interchange, not the cost-sheet report or a complete backup.
export function importItemCsv(text){
 if(typeof text!=='string'||new TextEncoder().encode(text).length>1024*1024)throw Error('CSV file exceeds 1 MB');
 if(text.includes('\uFFFD'))throw Error('Invalid CSV UTF-8');text=text.replace(/^\uFEFF/,'');const rows=[];let row=[],cell='',quoted=false,closed=false;
 for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++;}else{quoted=false;closed=true;}}else{if(/[\x00-\x1f\x7f]/.test(c))throw Error('CSV control character is not allowed');cell+=c;if(cell.length>500)throw Error('CSV cell too long');}continue;}
  if(closed&&c!==','&&c!=='\r'&&c!=='\n')throw Error('Invalid CSV quoting');
  if(c==='"'){if(cell||closed)throw Error('Invalid CSV quoting');quoted=true;continue;}
  if(c===','||c==='\r'||c==='\n'){row.push(cell);cell='';closed=false;if(c!==','){if(c==='\r'){if(text[i+1]!=='\n')throw Error('Invalid CSV line ending');i++;}rows.push(row);row=[];if(rows.length>51)throw Error('CSV has too many rows');}continue;}
  if(/[\x00-\x1f\x7f]/.test(c))throw Error('CSV control character is not allowed');cell+=c;if(cell.length>500)throw Error('CSV cell too long');
 }
 if(quoted)throw Error('Invalid CSV quoting');if(row.length||cell||closed){row.push(cell);rows.push(row);}
 const header=['dispatch','destination','reportingCurrency','description','origin','unit','quantity','saleable','invoiced','supplierRate','supplierCurrency'];
 if(rows.length<2||rows.length>51||rows[0].length!==header.length||rows[0].some((v,i)=>v!==header[i]))throw Error('Invalid CSV item header or row count');
 const model=blankModel();const [dispatch,destination,currency]=rows[1];if(!validCountry(dispatch)||!validCountry(destination)||dispatch===destination||!validCurrency(currency))throw Error('Invalid CSV route or currency');model.dispatch=dispatch;model.destination=destination;model.currency=currency;model.customsMode='generic';model.items=[];model.cap.itemId='item-1';
 for(const [index,r] of rows.slice(1).entries()){
  if(r.length!==header.length||r[0]!==dispatch||r[1]!==destination||r[2]!==currency)throw Error('CSV rows must use the same route and currency');
  const [, , ,description,origin,unit,quantity,saleable,invoiced,supplierRate,supplierCurrency]=r;
  if(!description.trim()||/^[\s]*[=+\-@]/.test(description)||!validCountry(origin)||!units.includes(unit)||!validCurrency(supplierCurrency))throw Error('Invalid CSV item');
  const it=blankItem('item-'+(index+1),dispatch,destination);Object.assign(it,{description,origin,unit,quantity,saleable,invoiced,supplierRate,supplierCurrency});it.customs.valueCurrency=currency;model.items.push(it);
 }
 return validateQuoteModel(model);
}
