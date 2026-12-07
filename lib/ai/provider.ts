/**
 * Cấu hình nhà cung cấp AI (API tương thích OpenAI chat/completions).
 * Chọn qua biến môi trường AI_PROVIDER: 'deepseek' (mặc định) hoặc 'mimo'.
 */

export interface Provider {
  baseUrl: string;
  apiKey: string | undefined;
  model: string;
}

/** Provider đã đủ cấu hình để gọi upstream. */
export type ConfiguredProvider = Provider & { apiKey: string };

export function getProvider(): Provider {
  if ((process.env.AI_PROVIDER ?? 'deepseek') === 'mimo') {
    return {
      baseUrl: process.env.MIMO_BASE_URL ?? '',
      apiKey: process.env.MIMO_API_KEY,
      model: process.env.MIMO_MODEL ?? '',
    };
  }
  return {
    baseUrl: process.env.DEEPSEEK_BASE_URL ?? 'https://api.deepseek.com',
    apiKey: process.env.DEEPSEEK_API_KEY,
    model: process.env.DEEPSEEK_MODEL ?? 'deepseek-chat',
  };
}

export function isProviderConfigured(p: Provider): p is ConfiguredProvider {
  return !!p.apiKey && !!p.baseUrl && !!p.model;
}
