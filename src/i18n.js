// Translation of engine diagnostics; interpolated user references remain literal.
const exact={
 'CSV file exceeds 1 MB':'CSV फाइल १ MB पेक्षा मोठी आहे',
 'Invalid CSV UTF-8':'CSV ची UTF-8 रचना अवैध आहे',
 'CSV control character is not allowed':'CSV मध्ये नियंत्रण अक्षर मान्य नाही',
 'Invalid CSV quoting':'CSV मधील अवतरण रचना अवैध आहे',
 'Invalid CSV line ending':'CSV ओळीचा शेवट अवैध आहे',
 'CSV has too many rows':'CSV मध्ये खूप जास्त ओळी आहेत',
 'CSV cell too long':'CSV मधील मजकूर खूप मोठा आहे',
 'Invalid CSV item header or row count':'CSV वस्तूंचे शीर्षक किंवा ओळींची संख्या अवैध आहे',
 'Invalid CSV route or currency':'CSV मार्ग किंवा चलन अवैध आहे',
 'CSV rows must use the same route and currency':'सर्व CSV ओळींमध्ये समान मार्ग आणि चलन आवश्यक आहे',
 'Invalid CSV item':'CSV वस्तूची माहिती अवैध आहे',
 'Payment assessment missing':'पेमेंट तपशील अपूर्ण आहे',
 'Invalid payment method':'पेमेंट पद्धत अवैध आहे',
 'Enter 2–20 payment installments':'पेमेंटचे २ ते २० हप्ते भरा',
 'Installment day must be whole':'हप्त्याचा दिवस पूर्णांक असावा',
 'Installment percentages must total 100%':'हप्त्यांच्या टक्केवारीची बेरीज १००% असावी',
 'Advance exceeds 100%':'आगाऊ रक्कम १००% पेक्षा अधिक आहे',
 '100% advance requires full advance':'१००% आगाऊ पद्धतीत संपूर्ण रक्कम आगाऊ असावी',
 'No balance remains; balance days must be zero':'उर्वरित रक्कम नाही; उर्वरित दिवस शून्य असावेत',
 'Payment days must be whole':'पेमेंटचे दिवस पूर्णांक असावेत',
 'Invalid shipment date':'शिपमेंट तारीख अवैध आहे',
 'Finance days must be whole':'वित्तपुरवठ्याचे दिवस पूर्णांक असावेत',
 'Select ACT/365 or ACT/360':'ACT/365 किंवा ACT/360 निवडा',
 'Invalid financing end date':'वित्तपुरवठ्याची अंतिम तारीख अवैध आहे',
 'Enter 1–20 financing cash flows':'१ ते २० वित्तपुरवठा प्रवाह भरा',
 'Invalid cash-flow date or date after financing end':'प्रवाहाची तारीख अवैध आहे किंवा अंतिम तारखेनंतर आहे',
 'Invalid cash-flow type':'वित्तप्रवाहाचा प्रकार अवैध आहे',
 'Cash-flow repayment exceeds outstanding principal':'परतफेड शिल्लक मूळ रकमेपेक्षा अधिक आहे',
 'Financing assessment missing':'वित्तपुरवठा तपासणी अपूर्ण आहे',
 'Installment due date is outside supported range':'हप्त्याची देय तारीख समर्थित मर्यादेबाहेर आहे',
 'Balance due date is outside supported range':'उर्वरित रकमेची देय तारीख समर्थित मर्यादेबाहेर आहे',
 'Invalid finance payer':'वित्तपुरवठा खर्च भरणारा अवैध आहे',
 'Maritime Incoterm requires sea transport':'या समुद्री Incoterm साठी समुद्र वाहतूक निवडा',
 'Unsupported reporting currency':'हिशोबाचे चलन समर्थित नाही',
 'Named delivery point missing':'ठरलेले सुपूर्दगी ठिकाण अपूर्ण आहे',
 'Transport mode missing':'वाहतूक प्रकार अपूर्ण आहे',
 'At least one item required':'किमान एक वस्तू आवश्यक आहे',
 'Invalid profit mode':'नफा मोजण्याची पद्धत अवैध आहे',
 'Margin must be below 100%':'मार्जिन १००% पेक्षा कमी असावे',
 'Required seller insurance cost/coverage needs confirmation':'विक्रेत्याचा आवश्यक विमा खर्च आणि संरक्षण तपासा',
 'Financing calculated separately; confirm no interest duplicated in Bank/FX or custom charges':'वित्तखर्च वेगळा मोजला आहे; तो बँक/FX किंवा इतर खर्चात पुन्हा नाही याची खात्री करा',
 'DDP: confirm seller can legally act as importer and pay import taxes at destination':'DDP: विक्रेत्याला गंतव्य देशात आयातदार म्हणून काम करता येते व कर भरता येतात याची खात्री करा',
 'DDP estimate uses independent declared customs value; recheck valuation and tax treatment before quoting':'DDP अंदाज स्वतंत्र घोषित सीमाशुल्क मूल्य वापरतो; कोटेशनपूर्वी मूल्यांकन व कर तपासा',
 'Generic manual customs amounts; no legal or compliance determination':'मॅन्युअल सीमाशुल्क रक्कम; कायदेशीर किंवा अनुपालन निर्णय दिलेला नाही',
 'Singapore GST estimate: user-confirmed value, duties and rate; exemptions and valuation require independent review':'सिंगापूर GST अंदाज वापरकर्त्याने भरलेल्या मूल्य, शुल्क व दरावर आधारित आहे; सवलती आणि मूल्यांकन स्वतंत्र तपासा',
 'Limited jurisdiction estimate: user-confirmed valuation, payable duties and rate; exemptions, other levies and recovery require independent review':'मर्यादित देशनिहाय अंदाज वापरकर्त्याच्या मूल्य, शुल्क व दरावर आधारित आहे; सवलती, इतर कर व परतावा स्वतंत्र तपासा',
 'Select valid cap scope, basis and supplier item':'मर्यादेची योग्य व्याप्ती, आधार आणि पुरवठादार वस्तू निवडा',
 'Cap unavailable: relevant estimate incomplete':'अंदाज अपूर्ण असल्याने कमाल मर्यादा उपलब्ध नाही',
 'Invalid cap amount':'कमाल मर्यादेची रक्कम अवैध आहे',
 'Missing invoiced quantity':'बिलातील प्रमाण अपूर्ण आहे',
 'Missing supplier FX or quantity':'पुरवठादार विनिमय दर किंवा प्रमाण अपूर्ण आहे',
 'Cap unavailable: zero-rate valuation invalid; use a valid manual valuation or adjust inputs':'शून्य दरावरील मूल्यांकन अवैध आहे; योग्य मॅन्युअल मूल्य भरा किंवा इनपुट बदला',
 'Infeasible even at zero supplier rate':'पुरवठादार दर शून्य असतानाही मर्यादा साध्य होत नाही',
 'Cap exceeds supported numeric range':'कमाल मर्यादा समर्थित संख्यात्मक मर्यादेबाहेर आहे',
 'Confirm minimum Clauses C or agreed coverage':'किमान Clauses C किंवा मान्य विमा संरक्षण तपासा',
 'Confirm Clauses A or agreed coverage':'Clauses A किंवा मान्य विमा संरक्षण तपासा',
 'Invalid country or currency':'देश किंवा चलन अवैध आहे',
 'File or storage exceeds 1 MB':'फाइल किंवा संग्रह १ MB पेक्षा मोठा आहे',
 'File exceeds 1 MB':'फाइल १ MB पेक्षा मोठी आहे',
 'Duplicate quotation IDs':'कोटेशन ओळखी पुनरावृत्त झाल्या आहेत',
 'Quotation name must contain 1–120 characters':'कोटेशन नावात १ ते १२० अक्षरे असावीत',
 'Unsupported quotation file version or size':'कोटेशन फाइलची आवृत्ती किंवा आकार समर्थित नाही',
 'Invalid quotation file':'कोटेशन फाइल अवैध आहे',
 'Invalid quotation record':'कोटेशन नोंद अवैध आहे',
 'Invalid quotation metadata':'कोटेशन तपशील अवैध आहे',
 'Unsupported quotation model version':'कोटेशन मॉडेलची आवृत्ती समर्थित नाही',
 'Missing installments':'हप्ते अपूर्ण आहेत',
 'Missing cash flows':'वित्तप्रवाह अपूर्ण आहेत'
};
Object.assign(exact,{
 'Invalid JSON':'JSON रचना अवैध आहे',
 'Browser storage quota exceeded':'ब्राउझर संग्रहाची मर्यादा संपली आहे; जागा मोकळी करा किंवा बॅकअप घ्या',
 'Browser storage unavailable':'ब्राउझर संग्रह उपलब्ध नाही',
 'Invalid item country or currency':'वस्तूचा देश किंवा चलन अवैध आहे',
 'Invalid charge currency':'खर्चाचे चलन अवैध आहे',
 'Percentage exceeds 100':'टक्केवारी १०० पेक्षा जास्त आहे',
 'Unsupported corridor or Incoterm':'मार्ग किंवा Incoterm समर्थित नाही',
 'Invalid payment method':'पेमेंट पद्धत अवैध आहे',
 'Confirm minimum Clauses C or agreed coverage':'किमान Clauses C किंवा मान्य विमा संरक्षण तपासा',
 'Confirm Clauses A or agreed coverage':'Clauses A किंवा मान्य विमा संरक्षण तपासा'
});
const fields={
 'purchased quantity':'खरेदी प्रमाण','saleable quantity':'विक्रीयोग्य प्रमाण','invoiced quantity':'बिलातील प्रमाण','allocation weight':'वाटप वजन','supplier rate':'पुरवठादार दर','description':'वर्णन',
 'Payment advance %':'आगाऊ पेमेंट टक्केवारी','Balance days after shipment':'शिपमेंटनंतरचे उर्वरित दिवस','Financed principal':'कर्जाची मूळ रक्कम','Annual finance rate %':'वार्षिक व्याज दर','Finance days':'वित्तपुरवठ्याचे दिवस','Profit rate':'नफा दर',
 'value':'मूल्य','customsFx':'सीमाशुल्क विनिमय दर','adjustment':'समायोजन','dutyRate':'शुल्क दर','taxRate':'कर दर','taxAdjustment':'कर आधार समायोजन','swsRate':'SWS दर','swsAmount':'SWS रक्कम','otherDuty':'इतर शुल्क','cessAmount':'उपकर रक्कम','dutyAmount':'शुल्क रक्कम','taxAmount':'कर रक्कम'
};
Object.assign(fields,{packing:'पॅकिंग',handling:'हाताळणी',inlandTransport:'देशांतर्गत वाहतूक',exportClearance:'निर्यात क्लिअरन्स',freight:'मालवाहतूक भाडे',insurance:'विमा',destinationHandling:'गंतव्य हाताळणी',localDelivery:'स्थानिक डिलिव्हरी',bankFx:'बँक / FX शुल्क',importClearance:'आयात क्लिअरन्स',unloading:'माल उतरवणे'});
function translateLabel(label){if(fields[label])return fields[label];const amount=label.match(/^(.+) amount$/);if(amount&&fields[amount[1]])return fields[amount[1]]+' रक्कम';return label;}
const suffixes={
 ' invalid category':'अवैध खर्च प्रकार', ' invalid item scope':'अवैध वस्तू व्याप्ती', ' invalid payer':'खर्च भरणारा अवैध आहे',
 ' quote inclusion not specified':'कोटेशनमध्ये समावेश निश्चित नाही', ' buyer direct payment cannot also be included in seller quote':'खरेदीदाराचा थेट खर्च विक्रेत्याच्या कोटेशनमध्ये पुन्हा समाविष्ट करू नका',
 ' invalid basis':'खर्चाचा आधार अवैध आहे', ' per-unit charge requires a specific item':'प्रति एकक खर्चासाठी वस्तू निवडा',
 ' N/A cannot have nonzero amount':'लागू नाही निवडल्यास रक्कम शून्य असावी', ' status missing':'स्थिती अपूर्ण आहे',
 ' FX must be positive':'विनिमय दर शून्यापेक्षा मोठा असावा', ' invalid currency':'चलन अवैध आहे', ' invalid customs currency':'सीमाशुल्क चलन अवैध आहे',
 ' invalid valuation currency':'मूल्यांकन चलन अवैध आहे', ' negative customs value':'सीमाशुल्क मूल्य ऋण आहे', ' valuation mode missing':'मूल्यांकन पद्धत अपूर्ण आहे',
 ' tax base selection missing':'कर आधार निवड अपूर्ण आहे', ' negative tax base':'कर आधार ऋण आहे',
 ' value must use whole fen':'मूल्य पूर्ण फेनमध्ये भरा', ' duty must use whole fen':'शुल्क पूर्ण फेनमध्ये भरा', ' consumption tax must use whole fen':'उपभोग कर पूर्ण फेनमध्ये भरा',
 ' VAT/GST rate exceeds 100%':'VAT/GST दर १००% पेक्षा जास्त आहे', ' Singapore amounts must be in SGD':'सिंगापूरच्या रकमा SGD मध्ये भरा',
 ' DDP requires independent manual customs value (quote-linked circular valuation unsupported)':'DDP साठी स्वतंत्र मॅन्युअल सीमाशुल्क मूल्य आवश्यक आहे; परस्परावलंबी मूल्यांकन समर्थित नाही',
 ' India requires value + applicable customs duties for IGST':'भारतासाठी IGST आधारात मूल्य आणि लागू सीमाशुल्क आवश्यक आहे',
 ' UAE VAT base must include duty':'UAE VAT आधारात लागू सीमाशुल्क समाविष्ट करा',
 ': seller-paid outside quote, reimbursed separately at cost by buyer':'विक्रेत्याने कोटेशनबाहेर भरलेला खर्च खरेदीदाराकडून स्वतंत्रपणे परत मिळतो',
 ': differs from indicative Incoterm allocation; confirm named point and contract':'सुचवलेल्या Incoterm वाटपापेक्षा वेगळे; ठिकाण आणि करार तपासा',
 ': EXW seller-paid arrangement; confirm contract and named delivery point':'EXW मध्ये विक्रेता खर्च भरतो; करार आणि ठिकाण तपासा',
 ': FCA buyer-paid export clearance; confirm contract and actual obligations':'FCA मध्ये खरेदीदार निर्यात क्लिअरन्स भरतो; करार तपासा'
};
const tails={
 'duplicate/missing ID':'ओळख क्रमांक नसलेला किंवा पुनरावृत्त आहे',
 'description missing':'वर्णन अपूर्ण आहे',
 'origin missing/invalid':'मूळ देश अपूर्ण किंवा अवैध आहे',
 'invalid unit':'एकक अवैध आहे',
 'requires invoiced ≤ saleable ≤ purchased':'बिलातील प्रमाण ≤ विक्रीयोग्य प्रमाण ≤ खरेदी प्रमाण असावे',
 'requires whole pieces/cartons':'नग किंवा कार्टनचे प्रमाण पूर्णांक असावे',
 'CEPA tariff line or origin mismatch':'CEPA टॅरिफ लाइन किंवा मूळ देश जुळत नाही',
 'HS6 missing':'HS6 अपूर्ण आहे',
 'destination tariff code missing':'गंतव्य टॅरिफ क्रमांक अपूर्ण आहे',
 'permit/certificate review missing':'परवाना किंवा प्रमाणपत्र तपासणी अपूर्ण आहे',
 'CEPA review missing':'CEPA तपासणी अपूर्ण आहे',
 'preference review missing':'प्राधान्य सवलत तपासणी अपूर्ण आहे',
 'preference tariff line or origin mismatch':'प्राधान्य सवलत टॅरिफ लाइन किंवा मूळ देश जुळत नाही'
};
export function translateDiagnostic(message,language){
 if(language!=='mr'||typeof message!=='string')return message;
 if(Object.hasOwn(exact,message))return exact[message];
 const payment=message.match(/^(Installment (\d+) (%|day)|Cash flow (\d+) amount) (missing|invalid)$/);if(payment){const label=payment[2]?'हप्ता '+payment[2]+' '+(payment[3]==='%'?'टक्केवारी':'दिवस'):'वित्तप्रवाह '+payment[4]+' रक्कम';return label+(payment[5]==='missing'?' — अपूर्ण':' — अवैध');}
 const fx=message.match(/^(.+): commercial FX ([A-Z]{3}) → ([A-Z]{3}) (missing|invalid)$/);if(fx){let context=fx[1].replace(/^Item (\d+) supplier$/,'वस्तू $1 पुरवठादार').replace(/^Item (\d+) customs payment$/,'वस्तू $1 सीमाशुल्क पेमेंट');context=translateLabel(context);return context+': व्यावसायिक विनिमय दर '+fx[2]+' → '+fx[3]+(fx[4]==='missing'?' — अपूर्ण':' — अवैध');}
 const currency=message.match(/^Item (\d+) customs amounts must use ([A-Z]{3})$/);if(currency)return 'वस्तू '+currency[1]+' सीमाशुल्क: रक्कम '+currency[2]+' मध्ये भरा';
 const custom=message.match(/^Identical custom charge inputs: (.+); consolidate or distinguish the actual charge basis$/);if(custom)return 'सारखे खर्च तपशील पुनरावृत्त: '+custom[1]+'; खर्च एकत्र करा किंवा त्यांचा प्रत्यक्ष आधार वेगळा दर्शवा';

 const unassigned=message.match(/^Unassigned cost: Item (\d+) (.+)$/);if(unassigned)return 'वस्तू '+unassigned[1]+' साठी न वाटलेला खर्च: '+translateLabel(unassigned[2]);
 const item=message.match(/^Item (\d+) (.+)$/);
 if(item&&Object.hasOwn(tails,item[2]))return 'वस्तू '+item[1]+': '+tails[item[2]];
 if(item){const detail=item[2].match(/^customs (\w+) (evidence missing|missing|invalid|N\/A amount conflicts|cannot be N\/A)$/);if(detail){const key=fields[detail[1]]||detail[1],status={'evidence missing':'पुरावा अपूर्ण आहे','missing':'अपूर्ण आहे','invalid':'अवैध आहे','N/A amount conflicts':'लागू नाही स्थितीशी रक्कम जुळत नाही','cannot be N/A':'लागू नाही असे निवडता येत नाही'}[detail[2]];return 'वस्तू '+item[1]+' सीमाशुल्क '+key+': '+status;}}
 for(const [suffix,text] of Object.entries(suffixes))if(message.endsWith(suffix)){const prefix=message.slice(0,-suffix.length).replace(/^Item (\d+) customs$/,'वस्तू $1 सीमाशुल्क');return translateLabel(prefix)+': '+text;}
 const duplicated=message.match(/^(Duplicate or missing charge reference|Overlapping charge category|Identical custom charge inputs): (.+)$/);if(duplicated)return ({'Duplicate or missing charge reference':'खर्च संदर्भ अपूर्ण किंवा पुनरावृत्त','Overlapping charge category':'खर्च प्रकार पुनरावृत्त','Identical custom charge inputs':'सारखे खर्च तपशील पुनरावृत्त'}[duplicated[1]])+': '+duplicated[2];
 const formatted=message.match(/^(.+?) (missing|invalid)$/);
 if(formatted){let label=translateLabel(formatted[1]);const match=label.match(/^Item (\d+) (.+)$/);if(match)label='वस्तू '+match[1]+' '+(fields[match[2]]||match[2]);return label+(formatted[2]==='missing'?' — अपूर्ण':' — अवैध');}
 const unknown=message.match(/^Unknown (.+) field: (.+)$/);if(unknown)return 'अनोळखी फील्ड: '+unknown[2];
 const missing=message.match(/^Missing (.+) field: (.+)$/);if(missing)return 'आवश्यक फील्ड अपूर्ण: '+missing[2];
 const numeric=message.match(/^Invalid numeric field: (.+)$/);if(numeric)return 'संख्यात्मक फील्ड अवैध: '+translateLabel(numeric[1]);
 const negative=message.match(/^Negative value is not allowed: (.+)$/);if(negative)return 'ऋण रक्कम मान्य नाही: '+translateLabel(negative[1]);
 const invalid=message.match(/^Invalid (.+)$/);if(invalid)return 'अवैध: '+translateLabel(invalid[1]);
 return message;
}
