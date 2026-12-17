import { site } from './site';

// Language-independent parts of the product pages. The docs links are matched by
// position with the `docs` list of the same page in src/i18n/landing/<lang>.ts.
const D = 'https://docs.democracyroutes.com';
export const docsUrl = D;

export const firstAssemblyUrl = `${D}/getting-started/first-assembly/`;

export type LandingKey = 'citizens' | 'nextcloud' | 'stack' | 'polis' | 'movements';
export const landingKeys: LandingKey[] = ['citizens', 'nextcloud', 'stack', 'polis', 'movements'];

export const landing: Record<LandingKey, {
  scene: 0 | 1 | 2 | 3 | 4 | null;   // drawing in the hero; null = the architecture diagram
  docsHome: string;                   // where "Read the docs" goes
  app?: string;                       // live application, if the page has one
  source: string;
  docs: string[];
  flow?: string[];                    // one drawing per step (src/components/Flow.astro), by position
  related: LandingKey[];
  software?: { name: string; category: string };
}> = {
  citizens: {
    scene: 0,
    docsHome: `${D}/getting-started/`,
    app: site.links.citizensApp,
    source: site.links.citizensSource,
    docs: [
      firstAssemblyUrl,
      `${D}/organizers/`,
      `${D}/privacy/consent/`,
      `${D}/admin/providers-egress/`,
      `${D}/reference/reports/`,
    ],
    flow: ['c-plan', 'c-join', 'c-consent', 'c-record', 'c-live', 'c-findings', 'c-review', 'c-report'],
    related: ['movements', 'nextcloud', 'polis'],
    software: { name: 'Citizens', category: 'BusinessApplication' },
  },
  nextcloud: {
    scene: 4,
    docsHome: `${D}/getting-started/install-nextcloud/`,
    source: site.links.nextcloudSource,
    docs: [
      `${D}/getting-started/requirements/`,
      `${D}/getting-started/install-nextcloud/`,
      `${D}/admin/updates/`,
      `${D}/admin/troubleshooting/`,
    ],
    related: ['citizens', 'stack', 'polis'],
  },
  stack: {
    scene: null,
    docsHome: `${D}/getting-started/standalone/`,
    source: site.links.selfHosted,
    docs: [
      `${D}/getting-started/requirements/`,
      `${D}/getting-started/standalone/`,
      `${D}/reference/configuration/`,
      `${D}/admin/backups/`,
      `${D}/admin/updates/`,
      `${D}/admin/troubleshooting/`,
      `${D}/polis/deployment/`,
      `${D}/bridge/setup/`,
      `${D}/architecture/`,
    ],
    related: ['citizens', 'nextcloud', 'polis'],
  },
  polis: {
    scene: 2,
    docsHome: `${D}/polis/`,
    app: site.links.polisApp,
    source: site.links.polisSource,
    docs: [
      `${D}/polis/`,
      `${D}/organizers/polis/`,
      `${D}/bridge/`,
      `${D}/polis/deployment/`,
      `${D}/polis/privacy/`,
    ],
    flow: ['p-statements', 'p-vote', 'p-write', 'scene-3', 'p-report'],
    related: ['citizens', 'movements', 'stack'],
    software: { name: 'Citizen-polis-orbis', category: 'BusinessApplication' },
  },
  movements: {
    scene: 0,
    docsHome: `${D}/getting-started/`,
    source: site.links.citizensSource,
    docs: [
      firstAssemblyUrl,
      `${D}/organizers/concepts/`,
      `${D}/privacy/consent/`,
      `${D}/getting-started/standalone/`,
      `${D}/admin/providers-egress/`,
    ],
    flow: ['m-plenary', 'm-split', 'scene-1', 'm-return'],
    related: ['citizens', 'polis', 'stack'],
  },
};
