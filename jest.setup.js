import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'node:util';

const {
  ReadableStream,
  WritableStream,
  TransformStream,
} = require('node:stream/web');
const { Blob } = require('node:buffer');
const { MessageChannel, MessagePort, BroadcastChannel } = require('node:worker_threads');

Object.assign(globalThis, {
  TextEncoder,
  TextDecoder,
  ReadableStream,
  WritableStream,
  TransformStream,
  Blob,
  MessageChannel,
  MessagePort,
  BroadcastChannel,
});

const { fetch: undiciFetch, Headers, Request, Response } = require('undici');

const testFetch = (input, init) => {
  const resolved =
    typeof input === 'string' ? new URL(input, 'http://localhost').href : input;
  return undiciFetch(resolved, init);
};

Object.assign(globalThis, { fetch: testFetch, Headers, Request, Response });

const { setupServer } = require('msw/node');
const { handlers } = require('./src/mocks/handlers');

export const server = setupServer(...handlers);

delete globalThis.MessageChannel;

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
