/**
 * Given an input string, return an array of chars (integers)
 * @param {string} text 
 * @returns {number[]} Array of char's number
 */
function textToCharArray(text: string): number[] {
  return text.split('').map(c => c.charCodeAt(0))
}

/**
 * Factory function for adding a dummy encode
 * @param {string|undefined} salt 
 * @returns {function}
 */
function applySaltFactory(salt?: string) {
  return salt 
    ? (code: number) => textToCharArray(salt).reduce((a, b) => a ^ b, code)
    : (code: number) => code
}

/**
 * Convert a number to hexadecimal
 * @param {number} charCode
 * @returns {string} Hexadecimal value
 */
function charCodeToHexa(charCode: number) {
  return (`0${(Number)(charCode).toString(16)}`).slice(-2)
}

/**
 * Encode a text message to hexadecimal.
 * Optionally you can provide a salt word to obfuscate the result.
 * @param {string} message 
 * @param {string|undefined} salt 
 * @returns {string} Hexadecimal string
 */
export function encode(message: string | object, salt = '') {
  const plaintext = typeof message === 'object' ? JSON.stringify(message) : message
  const applySalt = applySaltFactory(salt)
  return textToCharArray(plaintext)
    .map(applySalt)
    .map(charCodeToHexa)
    .join('')
};

/**
 * Decode an hexadecimal message to plain text.
 * Optionally you can provide a salt word to deobfuscate the result.
 * @param {string} message 
 * @param {string|undefined} salt 
 * @returns {string} Plain text string
 */
export function decode(encoded: string, salt = '') {
  const applySalt = applySaltFactory(salt)
  return (encoded.match(/.{1,2}/g) || [])
    .map(hex => Number.parseInt(hex, 16))
    .map(applySalt)
    .map(charCode => String.fromCharCode(charCode))
    .join('')
}

/**
 * Returns an encode/decoder functions configured with a salt password.
 * @param {string} salt 
 * @returns 
 */
export function getSaltedEncodeDecode(salt: string) {
  return {
    encode: (text: string) => encode(text, salt),
    decode: (encoded: string) => decode(encoded, salt),
  }
}
