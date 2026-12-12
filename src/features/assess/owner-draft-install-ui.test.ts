// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { act, createElement as h } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, expect, it, vi } from 'vitest';
import type { AccountState } from '@/features/pilot/useAccount';
import { draftInstallStrings, OwnerDraftInstallError, type OwnerDraftInstallPort, type OwnerDraftRow } from './selfservice/draft-install';
import { OwnerDraftInstall } from './selfservice/OwnerDraftInstall';

const id = (n: number) => `00000000-0000-0000-0000-${String(n).padStart(12, '0')}`;
const mocks = vi.hoisted(() => ({
 state: {
  kind: 'signedIn',
  userId: '00000000-0000-0000-0000-000000000003',
  email: 'student@example.test',
  consentVersion: '2026-11-02',
  profile: { role: 'participant', status: 'approved', code: 'STU' },
 } as AccountState,
 client: vi.fn(async () => ({ rpc: vi.fn(), schema: () => ({ rpc: vi.fn() }) })),
 bindSelfService: vi.fn(),
 bindOwnerDraftInstall: vi.fn(),
}));

vi.mock('@/features/pilot/SessionGate', () => ({
 useSessionAccount: () => ({ state: mocks.state }),
 useOptionalSessionAccount: () => ({ state: mocks.state }),
}));
vi.mock('@/features/pilot/client', () => ({ getPilotClient: mocks.client }));
vi.mock('@/features/assess/review-availability', () => ({
 RAD085_REVIEW_AVAILABLE: true,
 ASSESS_WRITTEN_CONSENT_VERSION: 'assess-written-2026-11-02-v3',
}));
vi.mock('@/features/assess/written-consent', () => ({ writtenConsent: vi.fn(async () => true) }));
vi.mock('@/features/assess/history-data', () => ({
 assessConsent: vi.fn(async () => true),
 historyPage: vi.fn(async () => ({ rows: [], next: null })),
}));
vi.mock('@/features/assess/runner-data', () => ({
 assignedPage: vi.fn(async () => ({ rows: [], next: null })),
 runnerPort: vi.fn(() => ({ start: vi.fn() })),
 isUuid: (v: unknown) => typeof v === 'string' && /^[a-f0-9-]{36}$/i.test(v),
}));
vi.mock('@/features/assess/practical-data', () => ({
 practicalAssignedPage: vi.fn(async () => ({ rows: [], next: null })),
 practicalPort: vi.fn(() => ({})),
}));
vi.mock('@/features/supervisor/P1Session', () => ({ useSupervisorAppointment: () => false }));
vi.mock('@/features/emergency/EmergencySession', () => ({ useEmergencyAlternate: () => ({ port: null }) }));
vi.mock('@/features/assess/Rad062Entry', () => ({
 Rad062Entry: ({ children }: { children: React.ReactNode }) => children,
}));
vi.mock('@/features/assess/selfservice/adapter', async importOriginal => {
 const actual = await importOriginal<typeof import('./selfservice/adapter')>();
 return {
  ...actual,
  bindSelfService: mocks.bindSelfService,
  bindOwnerDraftInstall: mocks.bindOwnerDraftInstall,
 };
});

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
const roots: Root[] = [];
const messages = (locale: 'en' | 'ar') => JSON.parse(readFileSync(`messages/${locale}.json`, 'utf8'));
const settle = () => act(async () => { for (let i = 0; i < 6; i++) await Promise.resolve(); });

async function mount(element: React.ReactNode, locale: 'en' | 'ar' = 'ar') {
 const host = document.createElement('div');
 document.body.append(host);
 const root = createRoot(host);
 roots.push(root);
 await act(async () => root.render(h(NextIntlClientProvider, { locale, messages: messages(locale), timeZone: 'UTC', children: element })));
 await settle();
 return host;
}

afterEach(async () => {
 for (const r of roots.splice(0)) await act(async () => r.unmount());
 document.body.innerHTML = '';
 vi.clearAllMocks();
 history.replaceState(null, '', '/');
});

it.each(['en', 'ar'] as const)('%s OwnerDraftInstall installs timed MCQ drafts in one click and blocks untimed/simulator drafts', async locale => {
 let installed: string | null = null;
 const rows: () => OwnerDraftRow[] = () => [
  { id: id(10), revision: 2, name: 'Test 3', track: 'mixed', durationSeconds: 1800, itemCount: 20, directInstallable: true, installedVersionId: installed },
  { id: id(11), revision: 1, name: 'Untimed', track: 'mixed', durationSeconds: null, itemCount: 5, directInstallable: false, installedVersionId: null },
  { id: id(12), revision: 1, name: 'Sim', track: 'mixed', durationSeconds: 1800, itemCount: 1, directInstallable: false, installedVersionId: null },
 ];
 const install = vi.fn(async () => { installed = id(99); return id(99); });
 const onInstalled = vi.fn();
 const port: OwnerDraftInstallPort = {
  list: vi.fn(async () => ({ rows: rows(), next: null })),
  install,
 };
 const s = draftInstallStrings[locale];
 const host = await mount(h(OwnerDraftInstall, { port, locale, onInstalled }), locale);
 expect(host.textContent).toContain('Test 3');
 expect(host.textContent).toContain(s.needsDuration);
 expect(host.textContent).toContain(s.needsBridge);
 const buttons = [...host.querySelectorAll('button')].filter(b => b.textContent === s.install);
 expect(buttons).toHaveLength(1);

 await act(async () => buttons[0]!.click());
 await settle();
 expect(install).toHaveBeenCalledWith(id(10), 2);
 expect(onInstalled).toHaveBeenCalledTimes(1);
 expect(host.textContent).toContain(s.installed);
 expect(host.textContent).toContain(s.saved);
});

it('OwnerDraftInstall renders an isolated alert when unavailable and AssessPanel renders AssessConsent strictly once', async () => {
 const s = draftInstallStrings.ar;
 const unavailablePort: OwnerDraftInstallPort = {
  list: vi.fn(async () => { throw new OwnerDraftInstallError('unavailable'); }),
  install: vi.fn(),
 };
 const errHost = await mount(h(OwnerDraftInstall, { port: unavailablePort, locale: 'ar', onInstalled: vi.fn() }), 'ar');
 expect(errHost.querySelector('[role="alert"]')?.textContent).toBe(s.unavailable);

 mocks.bindSelfService.mockResolvedValue({
  students: vi.fn(async () => ({ rows: [], next: null, serverTime: '2026-12-12T12:00:00Z' })),
  history: vi.fn(async () => ({ rows: [], next: null })),
 });
 history.replaceState(null, '', '/ar/assess?track=mixed');
 const { AssessPanel } = await import('./AssessPanel');
 const assessHost = await mount(h(AssessPanel), 'ar');
 expect(assessHost.querySelectorAll('[data-testid="assess-consent"]')).toHaveLength(1);
 expect(assessHost.querySelectorAll('[data-testid="selfservice-student"]')).toHaveLength(1);
 expect(assessHost.querySelectorAll('[data-testid="assess-assigned"]')).toHaveLength(1);
});
