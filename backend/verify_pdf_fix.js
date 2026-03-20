const pdf = require('pdf-parse');
console.log('Original pdf-parse type:', typeof pdf);

let pdfParse = pdf;
if (typeof pdfParse !== 'function' && pdfParse.default) {
    console.log('Using .default for pdf-parse');
    pdfParse = pdfParse.default;
}

console.log('Final pdfParse type:', typeof pdfParse);

const dataBuffer = Buffer.from('%PDF-1.4\n1 0 obj\n<< /Title (Test) >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF');
try {
    pdfParse(dataBuffer).then(res => {
        console.log('Success calling pdfParse');
    }).catch(err => {
        console.log('Error calling pdfParse (expected for invalid pdf but should be a function):', err.message);
    });
} catch (err) {
    console.log('CRITICAL: pdfParse is still not a function or failed to call:', err.message);
}
