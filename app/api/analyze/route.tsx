import { NextResponse } from 'next/server'

// Define the letters of the alphabet in an array for easy indexing
const alphabets = 'abcdefghijklmnopqrstuvwxyz'.split('')

// Define the reference frequency of each letter in English
const englishLetterFreqRef: Record<string, number> = {
  a: 7.487792,
  b: 1.295442,
  c: 3.544945,
  d: 3.621812,
  e: 13.99891,
  f: 2.183939,
  g: 1.73856,
  h: 4.225448,
  i: 6.653554,
  j: 0.269036,
  k: 0.465726,
  l: 3.569814,
  m: 3.39121,
  n: 6.741725,
  o: 7.372491,
  p: 2.428106,
  q: 0.262254,
  r: 6.140351,
  s: 6.945198,
  t: 9.852595,
  u: 3.004612,
  v: 1.157533,
  w: 1.691083,
  x: 0.278079,
  y: 1.643606,
  z: 0.036173,
}

/**
 * Encrypts or decrypts text using the Caesar cipher algorithm.
 *
 * @param text - The input text to be encrypted or decrypted
 * @param key - The shift key (0-25) used for the cipher operation
 * @param operation - The operation to perform: 'encode' to encrypt or 'decode' to decrypt
 * @returns The resulting encrypted or decrypted text in lowercase
 *
 * // Caesar cipher encryption formula
 * // C = (P + k) mod 26
 * // where C is the cipher letter, P is the plaintext letter, and k is the key
 * // Caesar cipher decryption formula
 * // P = (C - k + 26) mod 26
 * // where P is the plaintext letter, C is the cipher letter, and k is the key
 * @example
 * // Encode text with key 3
 * ceaserCrypt('hello', 3, 'encode') // returns 'khoor'
 *
 * @example
 * // Decode text with key 3
 * ceaserCrypt('khoor', 3, 'decode') // returns 'hello'
 *
 * @remarks
 * - Non-alphabetic characters are preserved as-is
 * - The input text is converted to lowercase before processing
 * - The modulo operator wraps around the alphabet correctly for both encoding and decoding
 */
const ceaserCrypt = (
  text: string,
  key: number,
  operation: 'encode' | 'decode',
) => {
  const result = text
    .toLowerCase()
    .split('')
    .map((letter) => {
      if (!alphabets.includes(letter)) return letter
      const index = alphabets.indexOf(letter)
      const shift =
        operation == 'encode' ? (index + key) % 26 : (index - key + 26) % 26
      return alphabets[shift]
    })
    .join('')
  return result
}

/**
 * Calculates the frequency of each letter in a given text.
 * @param {string} text - The input text to analyze for letter frequencies.
 * @returns {Record<string, number>} An object where keys are letters and values are their normalized frequencies (0-1).
 * @example
 * const freq = calculateFrequency("hello world");
 * // Returns: { a: 0, b: 0, c: 0, ..., e: 0.1, ..., h: 0.1, ... }
 */
const calculateFrequency = (text: string) => {
  const freq: Record<string, number> = {}
  let cleaned_text = text.replace(/[^a-zA-Z]/g, '')
  const length = cleaned_text.length

  alphabets.forEach((letter) => {
    const count = cleaned_text.split(letter).length - 1
    freq[letter] = count / length
  })
  return freq
}

/**
 * Calculates the Pearson correlation coefficient between two arrays of numbers.
 *
 * @param x - The first array of numeric values
 * @param y - The second array of numeric values
 * @returns The correlation coefficient between -1 and 1, where:
 *          1 indicates perfect positive correlation,
 *          -1 indicates perfect negative correlation,
 *          0 indicates no correlation
 *
 * Formula:
 * r = Σ[(xi - meanX)(yi - meanY)] /
 *     sqrt( Σ(xi - meanX)^2 * Σ(yi - meanY)^2 )
 *
 * @example
 * const result = correlation([1, 2, 3], [2, 4, 6]); // returns 1
 *
 * @throws {Error} If arrays have different lengths or contain invalid values
 */
const correlation = (x: number[], y: number[]) => {
  const x_mean =
    x.reduce((sum, xi) => {
      sum += xi
      return sum
    }, 0) / x.length

  const y_mean =
    y.reduce((sum, yi) => {
      sum += yi
      return sum
    }, 0) / y.length

  const numerator = x.reduce((sum, xi, i) => {
    sum += (xi - x_mean) * (y[i] - y_mean)
    return sum
  }, 0)

  const denumerator = Math.sqrt(
    x.reduce((sum, xi) => {
      sum += Math.pow(xi - x_mean, 2)
      return sum
    }, 0) *
      y.reduce((sum, yi) => {
        sum += Math.pow(yi - y_mean, 2)
        return sum
      }, 0),
  )
  return numerator / denumerator
}

/**
 * Handles POST requests for Caesar cipher encoding and decoding operations.
 *
 * @param req - The incoming HTTP request object containing JSON body with:
 *   - text: The input text to encode or decode
 *   - action: The operation type ('encode' or 'decode')
 *   - keyLength: The Caesar cipher key length (for encoding operations)
 *
 * @returns A NextResponse JSON object:
 *   - For 'encode' action: { encoded_text: string }
 *   - For 'decode' action: { key_length: number, highest_corr: number, decoded_text: string }
 *
 * @description
 * - **encode**: Normalizes input text to lowercase and applies Caesar cipher encoding
 * - **decode**: Analyzes letter frequency distribution, compares against English letter frequencies,
 *   determines the most likely key length through correlation analysis, and returns the decoded text
 *   with the calculated key length and correlation coefficient
 */
export const POST = async (req: Request) => {
  const { text, action, keyLength } = await req.json()
  const normalized_text = text.toLowerCase()

  switch (action) {
    case 'encode':
      const encoded_text = ceaserCrypt(normalized_text, keyLength, 'encode')
      return NextResponse.json({ encoded_text })
    case 'decode':
      const encoded_letters_freq = calculateFrequency(normalized_text)
      const english_freq = alphabets.map(
        (letter) => englishLetterFreqRef[letter] / 100,
      )

      let key_length = 0
      let highest_corr = -Infinity

      for (let i = 0; i < 26; i++) {
        const shifted_freq = alphabets.map((letter) => {
          return encoded_letters_freq[
            alphabets[(alphabets.indexOf(letter) + i) % 26]
          ]
        })
        const corr_coeff = correlation(english_freq, shifted_freq)
        if (corr_coeff > highest_corr) {
          highest_corr = corr_coeff
          key_length = i
        }
      }
      const decoded_text = ceaserCrypt(normalized_text, key_length, 'decode')
      return NextResponse.json({
        key_length,
        highest_corr,
        decoded_text,
      })
  }
}
