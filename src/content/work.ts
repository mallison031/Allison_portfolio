export type Discipline = 'product' | 'contract' | 'tool' | 'infra';

export type WorkEntry = {
  name: string;
  repo: string;
  url: string;
  commits: number;
  discipline: Discipline;
};

export const disciplineLabel: Record<Discipline, string> = {
  product: 'Product',
  contract: 'Contract',
  tool: 'Tooling',
  infra: 'Infra',
};

/** Repositories with the most commits authored by mallison031 in 2026. */
export const work: WorkEntry[] = [
  { name: 'soroban-cost-linter', repo: 'Tollcraft/soroban-cost-linter', url: 'https://github.com/Tollcraft/soroban-cost-linter', commits: 226, discipline: 'tool' },
  { name: 'soroban-budget-assert', repo: 'Tollcraft/soroban-budget-assert', url: 'https://github.com/Tollcraft/soroban-budget-assert', commits: 203, discipline: 'tool' },
  { name: 'accensa-app', repo: 'accensa/accensa-app', url: 'https://github.com/accensa/accensa-app', commits: 169, discipline: 'product' },
  { name: 'accensa-contracts', repo: 'accensa/accensa-contracts', url: 'https://github.com/accensa/accensa-contracts', commits: 163, discipline: 'contract' },
  { name: 'Pactwright-Kit', repo: 'Pactwright/Pactwright-Kit', url: 'https://github.com/Pactwright/Pactwright-Kit', commits: 151, discipline: 'tool' },
  { name: 'Pactwright-studio', repo: 'Pactwright/Pactwright-studio', url: 'https://github.com/Pactwright/Pactwright-studio', commits: 103, discipline: 'product' },
  { name: 'x402-facilitator-stellar', repo: 'accensa/x402-facilitator-stellar', url: 'https://github.com/accensa/x402-facilitator-stellar', commits: 78, discipline: 'infra' },
  { name: 'pr-reviewer', repo: 'wagmiiii/pr-reviewer', url: 'https://github.com/wagmiiii/pr-reviewer', commits: 78, discipline: 'tool' },
  { name: 'Ecommerce', repo: 'mallison031/Ecommerce', url: 'https://github.com/mallison031/Ecommerce', commits: 72, discipline: 'product' },
  { name: 'admit', repo: 'mallison031/admit', url: 'https://github.com/mallison031/admit', commits: 70, discipline: 'product' },
  { name: 'pactwright.github.io', repo: 'Pactwright/pactwright.github.io', url: 'https://github.com/Pactwright/pactwright.github.io', commits: 68, discipline: 'product' },
  { name: 'accensa-till', repo: 'accensa/accensa-till', url: 'https://github.com/accensa/accensa-till', commits: 67, discipline: 'product' },
  { name: 'Pactwright-contracts', repo: 'Pactwright/Pactwright-contracts', url: 'https://github.com/Pactwright/Pactwright-contracts', commits: 60, discipline: 'contract' },
  { name: 'Telegram-Bot', repo: 'mallison031/Telegram-Bot', url: 'https://github.com/mallison031/Telegram-Bot', commits: 34, discipline: 'product' },
  { name: 'soroban-cost-profiler', repo: 'Tollcraft/soroban-cost-profiler', url: 'https://github.com/Tollcraft/soroban-cost-profiler', commits: 24, discipline: 'tool' },
  { name: 'pactwright-evidence', repo: 'Pactwright/pactwright-evidence', url: 'https://github.com/Pactwright/pactwright-evidence', commits: 16, discipline: 'infra' },
  { name: 'Tollcraft docs', repo: 'Tollcraft/docs', url: 'https://github.com/Tollcraft/docs', commits: 14, discipline: 'tool' },
  { name: 'SoroBeacon', repo: 'sorotrail/SoroBeacon', url: 'https://github.com/sorotrail/SoroBeacon', commits: 8, discipline: 'tool' },
  { name: 'Fortexa', repo: 'Fortexa-stellar/Fortexa', url: 'https://github.com/Fortexa-stellar/Fortexa', commits: 7, discipline: 'infra' },
  { name: 'Invoice-Liquidity-Network', repo: 'Invoice-Liquidity-Network/Invoice-Liquidity-Network', url: 'https://github.com/Invoice-Liquidity-Network/Invoice-Liquidity-Network', commits: 7, discipline: 'contract' },
  { name: 'Remitwise-Contracts', repo: 'Remitwise-Org/Remitwise-Contracts', url: 'https://github.com/Remitwise-Org/Remitwise-Contracts', commits: 7, discipline: 'contract' },
  { name: 'Xelma-Backend', repo: 'TevaLabs/Xelma-Backend', url: 'https://github.com/TevaLabs/Xelma-Backend', commits: 7, discipline: 'infra' },
  { name: 'mergepay-web', repo: 'mergepay/mergepay-web', url: 'https://github.com/mergepay/mergepay-web', commits: 7, discipline: 'product' },
  { name: 'SoroTrail', repo: 'sorotrail/SoroTrail', url: 'https://github.com/sorotrail/SoroTrail', commits: 7, discipline: 'infra' },
  { name: 'payflow-backend', repo: 'MMM-pay/payflow-backend', url: 'https://github.com/MMM-pay/payflow-backend', commits: 6, discipline: 'infra' },
  { name: 'quicklendx-protocol', repo: 'QuickLendX/quicklendx-protocol', url: 'https://github.com/QuickLendX/quicklendx-protocol', commits: 6, discipline: 'contract' },
  { name: 'TrusTrove-app', repo: 'TrusTrove/TrusTrove-app', url: 'https://github.com/TrusTrove/TrusTrove-app', commits: 6, discipline: 'product' },
  { name: 'Credence-Backend', repo: 'CredenceOrg/Credence-Backend', url: 'https://github.com/CredenceOrg/Credence-Backend', commits: 5, discipline: 'infra' },
];
