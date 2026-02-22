import { pgTable, serial, varchar, text, boolean, integer, numeric, timestamp, date, bigint, unique } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// [1] 銘柄・企業マスター
export const companies = pgTable('companies', {
  id: serial('id').primaryKey(),
  symbol: varchar('symbol', { length: 20 }).notNull(),
  exchangeCode: varchar('exchange_code', { length: 10 }).notNull(),
  companyName: text('company_name').notNull(),
  industryCode: varchar('industry_code', { length: 10 }),
  isActive: boolean('is_active').default(true),
}, (t) => [
  unique().on(t.symbol, t.exchangeCode),
]);

export const companiesRelations = relations(companies, ({ many }) => ({
  analysis: many(companyAnalysis),
  financials: many(financialResults),
  prices: many(stockPrices),
  holdings: many(holdings),
}));

// [2] 四季報・ファンダメンタルズ
export const companyAnalysis = pgTable('company_analysis', {
  id: serial('id').primaryKey(),
  companyId: integer('company_id').references(() => companies.id, { onDelete: 'cascade' }),
  targetYear: integer('target_year').notNull(),
  targetQuarter: integer('target_quarter').notNull(),
  businessDescription: text('business_description'),
  characteristic: text('characteristic'),
  judgmentTitle: text('judgment_title'),
  commentary: text('commentary'),
  materialTopic: text('material_topic'),
  capitalRatio: numeric('capital_ratio'),
  roe: numeric('roe'),
  roa: numeric('roa'),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
});

export const companyAnalysisRelations = relations(companyAnalysis, ({ one }) => ({
  company: one(companies, {
    fields: [companyAnalysis.companyId],
    references: [companies.id],
  }),
}));

// [3] 業績推移
export const financialResults = pgTable('financial_results', {
  id: serial('id').primaryKey(),
  companyId: integer('company_id').references(() => companies.id, { onDelete: 'cascade' }),
  fiscalPeriod: date('fiscal_period').notNull(),
  revenue: bigint('revenue', { mode: 'number' }),
  operatingProfit: bigint('operating_profit', { mode: 'number' }),
  ordinaryProfit: bigint('ordinary_profit', { mode: 'number' }),
  netProfit: bigint('net_profit', { mode: 'number' }),
  eps: numeric('eps'),
  dividend: numeric('dividend'),
  statusLabel: varchar('status_label', { length: 10 }),
  isForecast: boolean('is_forecast').default(false),
});

export const financialResultsRelations = relations(financialResults, ({ one }) => ({
  company: one(companies, {
    fields: [financialResults.companyId],
    references: [companies.id],
  }),
}));

// [4] 株価 (TimescaleDB)
// Note: TimescaleDB hypertable setup requires raw SQL execution or migrations running `SELECT create_hypertable('stock_prices', 'time');`
export const stockPrices = pgTable('stock_prices', {
  time: timestamp('time', { withTimezone: true }).notNull(),
  companyId: integer('company_id').references(() => companies.id),
  symbol: varchar('symbol', { length: 20 }).notNull(),
  open: numeric('open'),
  high: numeric('high'),
  low: numeric('low'),
  close: numeric('close'),
  volume: bigint('volume', { mode: 'number' }),
  adjustmentFactor: numeric('adjustment_factor').default('1.0'),
});

export const stockPricesRelations = relations(stockPrices, ({ one }) => ({
  company: one(companies, {
    fields: [stockPrices.companyId],
    references: [companies.id],
  }),
}));

// [5] ユーザー & ポートフォリオ
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: varchar('username', { length: 50 }).notNull().unique(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  portfolios: many(portfolios),
}));

export const portfolios = pgTable('portfolios', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
});

export const portfoliosRelations = relations(portfolios, ({ one, many }) => ({
  user: one(users, {
    fields: [portfolios.userId],
    references: [users.id],
  }),
  holdings: many(holdings),
}));

export const holdings = pgTable('holdings', {
  id: serial('id').primaryKey(),
  portfolioId: integer('portfolio_id').references(() => portfolios.id, { onDelete: 'cascade' }),
  companyId: integer('company_id').references(() => companies.id),
  quantity: numeric('quantity').notNull(),
  averagePrice: numeric('average_price').notNull(),
  lastUpdated: timestamp('last_updated', { withTimezone: true }).defaultNow(),
}, (t) => [
  unique().on(t.portfolioId, t.companyId),
]);

export const holdingsRelations = relations(holdings, ({ one }) => ({
  portfolio: one(portfolios, {
    fields: [holdings.portfolioId],
    references: [portfolios.id],
  }),
  company: one(companies, {
    fields: [holdings.companyId],
    references: [companies.id],
  }),
}));
