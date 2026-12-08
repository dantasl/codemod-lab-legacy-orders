// Invoice configuration stays usable without HTTP credentials.
const config = {
  taxRate: 0.08,
  get port(): string | number { return process.env.PORT || 3000; },
  get apiKey(): string | undefined { return process.env.API_KEY; }
};
export = config;
