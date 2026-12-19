jest.mock('./mocks/browser', () => ({
  worker: { start: jest.fn() },
}));

jest.mock('./services/navigation', () => ({
  reloadPage: jest.fn(),
}));

jest.mock('react-dom/client', () => ({
  createRoot: jest.fn(() => ({ render: jest.fn() })),
}));

jest.mock('./index.css', () => ({}));

beforeEach(() => {
  jest.resetModules();
  document.body.innerHTML = '<div id="root"></div>';
});

async function getMocks() {
  const { worker } = await import('./mocks/browser');
  const { createRoot } = await import('react-dom/client');
  return { worker, createRoot };
}

async function flushStartup() {
  await import('./main');
  await new Promise((resolve) => setTimeout(resolve, 0));
}

describe('main.jsx', () => {
  test('monta la aplicación con el Provider de Redux cuando MSW inicia bien', async () => {
    const { worker, createRoot } = await getMocks();
    worker.start.mockResolvedValue(undefined);

    await flushStartup();

    expect(worker.start).toHaveBeenCalledTimes(1);
    expect(createRoot).toHaveBeenCalledWith(document.getElementById('root'));
    const render = createRoot.mock.results[0].value.render;
    expect(render).toHaveBeenCalledTimes(1);
    const strictModeTree = render.mock.calls[0][0];
    expect(strictModeTree.props.children.props.store).toBeDefined();
  });

  test('renderiza StartupError cuando el worker de MSW no logra registrarse', async () => {
    const { worker, createRoot } = await getMocks();
    worker.start.mockRejectedValue(new Error('falla de registro'));
    jest.spyOn(console, 'error').mockImplementation(() => {});

    await flushStartup();

    const render = createRoot.mock.results[0].value.render;
    expect(render).toHaveBeenCalledTimes(1);

    const { default: StartupError } = await import('./components/StartupError');
    const element = render.mock.calls[0][0];
    expect(element.type).toBe(StartupError);
    expect(element.props.message).toContain('El servicio de datos local no está disponible');

    const { reloadPage } = await import('./services/navigation');
    element.props.onRetry();
    expect(reloadPage).toHaveBeenCalledTimes(1);

    console.error.mockRestore();
  });
});
