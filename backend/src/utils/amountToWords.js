const ones = [
    '',
    'One',
    'Two',
    'Three',
    'Four',
    'Five',
    'Six',
    'Seven',
    'Eight',
    'Nine',
    'Ten',
    'Eleven',
    'Twelve',
    'Thirteen',
    'Fourteen',
    'Fifteen',
    'Sixteen',
    'Seventeen',
    'Eighteen',
    'Nineteen',
]

const tens = [
    '',
    '',
    'Twenty',
    'Thirty',
    'Forty',
    'Fifty',
    'Sixty',
    'Seventy',
    'Eighty',
    'Ninety',
]

const convertBelowThousand = (num) => {
    let words = ''

    if (num >= 100) {
        words += ones[Math.floor(num / 100)] + ' Hundred '
        num %= 100
    }

    if (num >= 20) {
        words += tens[Math.floor(num / 10)] + ' '
        num %= 10
    }

    if (num > 0) {
        words += ones[num] + ' '
    }

    return words.trim()
}

const amountToWords = (amount) => {
    amount = Number(amount)

    if (!Number.isFinite(amount) || amount < 0) {
        throw new Error('Invalid amount')
    }

    const rupees = Math.floor(amount)
    const paise = Math.round((amount - rupees) * 100)

    if (rupees > 999999999) {
        throw new Error('Amount exceeds supported limit')
    }

    let words = ''

    const crore = Math.floor(rupees / 10000000)
    const lakh = Math.floor((rupees % 10000000) / 100000)
    const thousand = Math.floor((rupees % 100000) / 1000)
    const remainder = rupees % 1000

    if (crore) words += convertBelowThousand(crore) + ' Crore '
    if (lakh) words += convertBelowThousand(lakh) + ' Lakh '
    if (thousand) words += convertBelowThousand(thousand) + ' Thousand '
    if (remainder) words += convertBelowThousand(remainder)

    words = words.trim() || 'Zero'

    if (paise) {
        words += ' and ' + convertBelowThousand(paise) + ' Paise'
    }

    return words + ' Rupees Only'
}

module.exports = amountToWords
