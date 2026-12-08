import { test, expect } from 'vitest';

// Test authOptions configuration directly using import
const { authOptions } = await import('../auth');

test('authOptions has correct structure', () => {
  expect(authOptions).toBeDefined();
  expect(authOptions.providers).toBeDefined();
  expect(Array.isArray(authOptions.providers)).toBe(true);
  expect(authOptions.providers.length).toBeGreaterThan(0);
  
  const googleProvider = authOptions.providers.find((p: any) => p.id === 'google');
  expect(googleProvider).toBeDefined();
  expect(googleProvider.id).toBe('google');
  expect(googleProvider.name).toBe('Google');
});

test('authOptions has JWT session strategy', () => {
  expect(authOptions.session).toBeDefined();
  expect(authOptions.session?.strategy).toBe('jwt');
});

test('authOptions has custom signIn page', () => {
  expect(authOptions.pages).toBeDefined();
  expect(authOptions.pages?.signIn).toBe('/auth/signin');
});

test('authOptions callbacks include jwt and session', () => {
  expect(authOptions.callbacks).toBeDefined();
  expect(typeof authOptions.callbacks?.jwt).toBe('function');
  expect(typeof authOptions.callbacks?.session).toBe('function');
});