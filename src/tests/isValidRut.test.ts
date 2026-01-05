import { isValidRut } from '../core/isValidRut';

describe('The RUT Validator', () => {
  it('validates a RUT with standard format when it is valid', () => {
    const rut = '12345678-5';

    const result = isValidRut(rut);

    expect(result).toBe(true);
  });

  it('validates a RUT without dots when it is valid', () => {
    const rut = '12345678-5';

    const result = isValidRut(rut);

    expect(result).toBe(true);
  });

  it('validates a RUT without dots and dash when it is valid', () => {
    const rut = '123456785';

    const result = isValidRut(rut);

    expect(result).toBe(true);
  });

  it('validates a RUT with uppercase K as verifier when it is valid', () => {
    const rut = '4333333-K';

    const result = isValidRut(rut);

    expect(result).toBe(true);
  });

  it('validates a RUT with lowercase k as verifier when it is valid', () => {
    const rut = '4333333-k';

    const result = isValidRut(rut);

    expect(result).toBe(true);
  });

  it('rejects a RUT with incorrect verifier digit', () => {
    const rut = '12345678-9';

    const result = isValidRut(rut);

    expect(result).toBe(false);
  });

  it('rejects a RUT with less than 7 digits in body', () => {
    const rut = '123456-7';

    const result = isValidRut(rut);

    expect(result).toBe(false);
  });

  it('rejects an empty RUT', () => {
    const rut = '';

    const result = isValidRut(rut);

    expect(result).toBe(false);
  });

  it('rejects a RUT with only spaces', () => {
    const rut = '   ';

    const result = isValidRut(rut);

    expect(result).toBe(false);
  });

  it('rejects a RUT with invalid characters in body', () => {
    const rut = '12A45678-5';

    const result = isValidRut(rut);

    expect(result).toBe(false);
  });
});
