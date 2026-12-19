import { reloadPage } from '../navigation';

describe('reloadPage', () => {
  test('invoca window.location.reload sin lanzar errores', () => {
    expect(() => reloadPage()).not.toThrow();
  });
});
