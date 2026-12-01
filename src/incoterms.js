// Illustrative cost allocation, NOT contractual/legal determination.
export const termRules={
 EXW:{name:'Ex Works',risk:'Goods available at named origin place; not loaded',seller:['packing']},
 FCA:{name:'Free Carrier',risk:'Handover to carrier at named origin place',seller:['packing','handling','inlandTransport','exportClearance']},
 FAS:{name:'Free Alongside Ship',risk:'Alongside vessel at origin port',seller:['packing','handling','inlandTransport','exportClearance']},
 FOB:{name:'Free On Board',risk:'On board vessel at origin port',seller:['packing','handling','inlandTransport','exportClearance']},
 CFR:{name:'Cost and Freight',risk:'On board vessel at origin port',seller:['packing','handling','inlandTransport','exportClearance','freight']},
 CIF:{name:'Cost, Insurance and Freight',risk:'On board vessel at origin port',seller:['packing','handling','inlandTransport','exportClearance','freight','insurance'],insurance:'Confirm minimum Clauses C or agreed coverage'},
 CPT:{name:'Carriage Paid To',risk:'Handover to carrier at agreed origin point',seller:['packing','handling','inlandTransport','exportClearance','freight']},
 CIP:{name:'Carriage and Insurance Paid To',risk:'Handover to carrier at agreed origin point',seller:['packing','handling','inlandTransport','exportClearance','freight','insurance'],insurance:'Confirm Clauses A or agreed coverage'},
 DAP:{name:'Delivered at Place',risk:'At named destination, ready for unloading',seller:['packing','handling','inlandTransport','exportClearance','freight','localDelivery']},
 DPU:{name:'Delivered at Place Unloaded',risk:'Unloaded at named destination',seller:['packing','handling','inlandTransport','exportClearance','freight','localDelivery','unloading']},
 DDP:{name:'Delivered Duty Paid',risk:'At named destination, ready for unloading',seller:['packing','handling','inlandTransport','exportClearance','freight','localDelivery','importClearance'],importSeller:true}
};
export const maritime=['FAS','FOB','CFR','CIF'];
export function suggestedPayer(term,category){if(['bankFx','custom','destinationHandling'].includes(category))return null;return termRules[term]?.seller.includes(category)?'seller':'buyer';}
export function applyTemplate(model){for(const c of model.charges){const payer=suggestedPayer(model.incoterm,c.category);if(payer){c.payer=payer;c.inQuote=payer==='seller';}}return model;}
