// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { act, createElement as h } from "react";
import { createRoot, type Root } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Link } from "@/i18n/navigation";
import { OwnerAssessPanel } from "./OwnerAssessPanel";
import { AuthoringEntry } from "./AuthoringEntry";
import { Management } from "./selfservice/Management";
import { selfServiceStrings } from "./selfservice/strings";
import { createSelfServicePort } from "./selfservice/adapter";
import type { Transport } from "./selfservice/contracts";

const id = (n: number) => `00000000-0000-0000-0000-${String(n).padStart(12, "0")}`;

const mocks = vi.hoisted(() => ({
  client: vi.fn(),
  role: "owner" as "owner" | "participant",
  gradingMounted: 0,
  rad062Mounted: 0,
  capturedLinkProps: [] as Record<string, unknown>[],
}));

vi.mock("next-intl/navigation", () => ({
  createNavigation: () => ({
    Link: (props: Record<string, unknown>) => {
      mocks.capturedLinkProps.push(props);
      return h("a", { href: String(props.href ?? "#") }, props.children as React.ReactNode);
    },
    usePathname: () => "/",
    useRouter: () => ({}),
  }),
}));
vi.mock("@/features/pilot/client", () => ({ getPilotClient: mocks.client }));
vi.mock("@/features/pilot/SessionGate", () => ({
  useSessionAccount: () => ({
    state: {
      kind: "signedIn",
      userId: id(1),
      displayName: "Synthetic",
      consentVersion: "2026-11-02",
      profile: { role: mocks.role, status: "approved", code: "SYN" },
    },
  }),
}));
vi.mock("@/features/pilot/OwnerDirectory", () => ({ OwnerDirectory: () => null }));
vi.mock("./ManualGradingEntry", () => ({
  ManualGradingEntry: () => {
    mocks.gradingMounted++;
    return h("div", { "data-testid": "grading-probe" });
  },
}));
vi.mock("./selfservice/SelfServiceSession", () => ({ SelfServiceSession: () => null }));
vi.mock("./Rad062Entry", () => ({
  Rad062Entry: ({ children }: { children?: React.ReactNode }) => {
    mocks.rad062Mounted++;
    return h("div", { "data-testid": "rad062-probe" }, children);
  },
}));
vi.mock("../authoring-review/Session", () => ({
  GroupPicker: () => null,
  AuthoringSession: () => null,
}));

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const messages = JSON.parse(readFileSync("messages/en.json", "utf8"));
const roots: Root[] = [];
const settle = () => act(async () => { for (let i = 0; i < 15; i++) await Promise.resolve(); });

async function mount(node: React.ReactNode) {
  const div = document.createElement("div");
  document.body.append(div);
  const root = createRoot(div);
  roots.push(root);
  await act(async () => root.render(h(NextIntlClientProvider, { locale: "en", messages, timeZone: "UTC", children: node })));
  await settle();
  return div;
}

async function openDetails(el: HTMLDetailsElement) {
  await act(async () => {
    el.open = true;
    el.dispatchEvent(new Event("toggle"));
  });
  await settle();
}

afterEach(async () => {
  for (const r of roots.splice(0)) await act(async () => r.unmount());
  document.body.innerHTML = "";
  mocks.role = "owner";
  mocks.gradingMounted = 0;
  mocks.rad062Mounted = 0;
  mocks.capturedLinkProps = [];
  vi.resetAllMocks();
});

describe("Batch 3: deferred OwnerAssessPanel and OwnerContentPanel reads", () => {
  it("defers assign/published/content queries until each Fold opens while keeping ManualGradingEntry eager", async () => {
    const calls: { name: string; args: Record<string, unknown> }[] = [];
    const rpc = vi.fn((name: string, args: Record<string, unknown> = {}) => {
      calls.push({ name, args });
      const data = name === "assignments_page_v1"
        ? { rows: [], next: null }
        : { version: 1, rows: [], next: null };
      const p = Promise.resolve({ data, error: null });
      return Object.assign(p, { abortSignal: () => p });
    });
    mocks.client.mockResolvedValue({ schema: () => ({ rpc }) });

    const div = await mount(h(OwnerAssessPanel, { section: "assess" }));
    expect(mocks.gradingMounted).toBe(1);
    expect(calls).toHaveLength(0);

    // Opening Assign fetches groups and versions only.
    await openDetails(div.querySelector<HTMLDetailsElement>('[data-testid="assess-assign"]')!);
    expect(calls.map(c => `${c.name}:${String(c.args.p_kind ?? "")}`).sort()).toEqual([
      "owner_page_v1:groups",
      "owner_page_v1:versions",
    ]);

    // Opening Published mounts OwnerAssignments and fetches assignments list.
    calls.length = 0;
    await openDetails(div.querySelector<HTMLDetailsElement>('[data-testid="assess-published"]')!);
    expect(calls.map(c => c.name).sort()).toEqual(["assignment_page_v2", "owner_page_v1"]);

    // Opening Content mounts OwnerContentPanel, but content_page_v1 waits for inner Advanced details.
    calls.length = 0;
    const contentFold = div.querySelector<HTMLDetailsElement>('[data-testid="assess-content-section"]')!;
    await openDetails(contentFold);
    expect(calls).toHaveLength(0);

    const advancedDetails = div.querySelector<HTMLDetailsElement>('[data-testid="assess-content"] details')!;
    await openDetails(advancedDetails);
    expect(calls.map(c => c.name)).toEqual(["content_page_v1"]);
  });
});

describe("Batch 3: Management owner capability skip", () => {
  const makeTransport = (): [ReturnType<typeof vi.fn<Transport>>, string[]] => {
    const called: string[] = [];
    const fn = vi.fn<Transport>(async (name, args) => {
      called.push(name);
      if (name === "quiz_capability_v1") return true;
      if (name === "quiz_permissions_v1") return [];
      if (name === "selfservice_metadata_page_v1") {
        return { version: 1, serverTime: "2026-12-18T12:00:00Z", next: null, rows: args.p_kind === "versions" ? [] : [] };
      }
      throw new Error(`Unexpected RPC ${name}`);
    });
    return [fn, called];
  };

  it("skips quiz_capability_v1 for owner (3 RPCs) and retains it for supervisors (3 RPCs without permissions)", async () => {
    const [ownerTransport, ownerCalls] = makeTransport();
    await mount(h(Management, { port: createSelfServicePort(ownerTransport), owner: true, strings: selfServiceStrings.en, locale: "en" }));
    expect(ownerCalls).not.toContain("quiz_capability_v1");
    expect(ownerCalls.sort()).toEqual([
      "quiz_permissions_v1",
      "selfservice_metadata_page_v1",
      "selfservice_metadata_page_v1",
    ]);

    const [supTransport, supCalls] = makeTransport();
    await mount(h(Management, { port: createSelfServicePort(supTransport), owner: false, strings: selfServiceStrings.en, locale: "en" }));
    expect(supCalls).toContain("quiz_capability_v1");
    expect(supCalls).not.toContain("quiz_permissions_v1");
    expect(supCalls.sort()).toEqual([
      "quiz_capability_v1",
      "selfservice_metadata_page_v1",
      "selfservice_metadata_page_v1",
    ]);
  });
});

describe("Batch 3: AuthoringEntry duplicate Rad062Entry guard", () => {
  it("skips Rad062Entry when nameChecked is true and wraps by default when false", async () => {
    mocks.role = "participant";
    mocks.client.mockResolvedValue(null);

    await mount(h(AuthoringEntry as (props: { nameChecked?: boolean }) => React.ReactNode, { nameChecked: true }));
    expect(mocks.rad062Mounted).toBe(0);

    await mount(h(AuthoringEntry));
    expect(mocks.rad062Mounted).toBe(1);
  });
});

describe("Batch 3: i18n Link prefetch default", () => {
  it("defaults prefetch to false and forwards explicit prefetch={true}", async () => {
    await mount(h("div", null, h(Link, { href: "/training" }, "Default"), h(Link, { href: "/account", prefetch: true }, "Explicit")));
    expect(mocks.capturedLinkProps).toHaveLength(2);
    expect(mocks.capturedLinkProps[0]?.prefetch).toBe(false);
    expect(mocks.capturedLinkProps[1]?.prefetch).toBe(true);
  });
});
