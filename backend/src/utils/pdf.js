const puppeteer = require('puppeteer')

exports.generatePDFInvoice = async (html) => {
    const browser = await puppeteer.launch({ headless: true })
    try {
        const page = await browser.newPage()
        await page.setContent(html, {
            waitUntil: 'networkidle0',
        })
        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true,
            preferCSSPageSize: true,
            margin: {
                top: '16mm',
                right: '16mm',
                bottom: '16mm',
                left: '16mm',
            },
        })
        return Buffer.from(pdfBuffer)
    } finally {
        await browser.close()
    }
}
