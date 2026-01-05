export function isValidRut(rut: string): boolean {
  const normalized = normalizeRut(rut);
  const minimumRutLength = 8;
  if (normalized.length < minimumRutLength) return false;

  const bodyAndVerifier = extractBodyAndVerifier(normalized);
  if (!bodyAndVerifier) return false;

  const { body, verifier } = bodyAndVerifier;

  if (!hasValidLength(body)) return false;
  if (!isNumericBody(body)) return false;

  const expectedVerifier = calculateExpectedVerifier(body);
  return isValidVerifier(expectedVerifier, verifier);
}

function normalizeRut(rut: string): string {
  return rut.replace(/\./g, '').replace(/-/g, '').trim();
}

function extractBodyAndVerifier(normalized: string): { body: string; verifier: string } | null {
  const minimumLengthForBodyAndVerifier = 2;
  if (normalized.length < minimumLengthForBodyAndVerifier) return null;
  const body = normalized.slice(0, -1);
  const verifier = normalized.slice(-1).toUpperCase();
  return { body, verifier };
}

function hasValidLength(body: string): boolean {
  const minimumLength = 7;
  return body.length >= minimumLength;
}

function isNumericBody(body: string): boolean {
  return /^\d+$/.test(body);
}

function calculateExpectedVerifier(body: string): string {
  const initialMultiplier = 2;
  const maximumMultiplier = 7;
  const moduloBase = 11;
  const verifierForZero = '0';
  const verifierForK = 'K';
  const remainderWhenZero = 11;
  const remainderWhenK = 10;

  let sum = 0;
  let multiplier = initialMultiplier;

  for (let i = body.length - 1; i >= 0; i--) {
    const digit = parseInt(body.charAt(i));
    sum += multiplier * digit;
    multiplier = multiplier < maximumMultiplier ? multiplier + 1 : initialMultiplier;
  }

  const remainder = sum % moduloBase;
  const calculated = moduloBase - remainder;

  if (calculated === remainderWhenZero) return verifierForZero;
  if (calculated === remainderWhenK) return verifierForK;
  return calculated.toString();
}

function isValidVerifier(expected: string, provided: string): boolean {
  return expected === provided;
}
