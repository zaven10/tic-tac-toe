import { ITelegramApiResponse, ITelegramErrorResponse } from "~/interfaces";

export class TelegramNotifier {
  private static readonly API_ENDPOINT = '/api/telegram' as const;

  private readonly isConfigured: boolean;

  constructor() {
    this.isConfigured = this.validateConfiguration();

    if (!this.isConfigured) {
      console.warn(
        '[TelegramNotifier] Service is not configured. Messages will not be sent. ' +
        'Set NUXT_PUBLIC_TELEGRAM_BOT_TOKEN and NUXT_PUBLIC_TELEGRAM_CHAT_ID in your .env file.'
      );
    }
  }


  private validateConfiguration(): boolean {
    try {
      const config = useRuntimeConfig();

      const { telegramBotToken, telegramChatId } = config.public;

      return Boolean(telegramBotToken && telegramChatId);
    } catch (error) {
      console.error('[TelegramNotifier] Failed to access runtime config:', error);

      return false;
    }
  }

  public async send(message: string): Promise<boolean> {
    if (!this.isConfigured) {
      console.warn('[TelegramNotifier] Cannot send message: service not configured');

      return false;
    }

    if (!message.trim().length) {
      console.error('[TelegramNotifier] Invalid message: message must be a non-empty string');
      
      return false;
    }

    try {
      const response = await $fetch<ITelegramApiResponse>(TelegramNotifier.API_ENDPOINT, {
        method: 'POST',
        body: { message },
      });

      if (response.success) {
        console.info('[TelegramNotifier] Message sent successfully', {
          messageId: response.messageId,
          preview: message.substring(0, 50),
        });

        return true;
      }

      console.error('[TelegramNotifier] Unexpected response:', response);

      return false;
    } catch (err) {
      console.error('[TelegramNotifier] Failed to send message:', err);

      return false;
    }
  }
}
