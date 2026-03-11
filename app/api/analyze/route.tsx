import { NextResponse } from 'next/server'

const letters = 'abcdefghijklmnopqrstuvwxyz'.split('')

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

const ceaserCrypt = (
  text: string,
  key: number,
  operation: 'encode' | 'decode',
) => {
  const result = text
    .toLowerCase()
    .split('')
    .map((letter) => {
      if (!letters.includes(letter)) return letter

      const index = letters.indexOf(letter)
      const shift =
        operation == 'encode' ? (index + key) % 26 : (index - key + 26) % 26
      return letters[shift]
    })
    .join('')
  return result
}

const calculateFrequency = (text: string) => {
  const freq: Record<string, number> = {}
  const length = text.length

  letters.forEach((letter) => {
    const count = text.split(letter).length - 1
    freq[letter] = count / length
  })
  return freq
}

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

export const POST = async (req: Request) => {
  const { text, action, keylength } = await req.json()
  const normalized_text = text.toLowerCase()

  switch (action) {
    case 'encode':
      const encoded_text = ceaserCrypt(normalized_text, keylength, 'encode')
      return NextResponse.json({ encoded_text })
    case 'decode':
      const freq = calculateFrequency(normalized_text)
      const english_freq = letters.map((l) => englishLetterFreqRef[l] / 100)

      let key_length = 0
      let highest_corr = -Infinity

      for (let i = 0; i < 26; i++) {
        const shifted_code = letters.map((letter) => {
          return freq[letters[(letters.indexOf(letter) + i) % 26]]
        })
        const corr_coeff = correlation(english_freq, shifted_code)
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
