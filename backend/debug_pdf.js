const pdfRequest = require('pdf-parse');
const dataBuffer = Buffer.from('%PDF-1.4\n1 0 obj\n<< /Title (Test) >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF');

async function test() {
    try {
        let result;
        if (typeof pdfRequest === 'function') {
            console.log('Using as function');
            result = await pdfRequest(dataBuffer);
        } else if (pdfRequest.PDFParse) {
            console.log('Using PDFParse class');
            const pdf = new pdfRequest.PDFParse();
            result = await pdf.parse(dataBuffer);
        } else if (pdfRequest.default && typeof pdfRequest.default === 'function') {
             console.log('Using default export as function');
             result = await pdfRequest.default(dataBuffer);
        } else {
            throw new Error('Could not find a valid parse function');
        }
        console.log('SUCCESS:', result);
    } catch (err) {
        console.log('ERROR:', err.message);
    }
}
test();
