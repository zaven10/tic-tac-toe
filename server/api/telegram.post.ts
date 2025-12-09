import { ITelegramRequestBody } from "~/interfaces";

interface TelegramApiResponse {
  ok: boolean;
  result?: {
    message_id: number;
  };
  description?: string;
}

const TELEGRAM_API_BASE_URL = 'https://api.telegram.org' as const;

const MAX_MESSAGE_LENGTH = 4096;

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();

  const { telegramBotToken: token, telegramChatId: chatId } = config.public;

  if (!token || !chatId) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Telegram configuration missing. Check NUXT_PUBLIC_TELEGRAM_BOT_TOKEN and NUXT_PUBLIC_TELEGRAM_CHAT_ID',
    });
  }

  const body = await readBody<ITelegramRequestBody>(event);
  
  if (!body?.message || typeof body.message !== 'string') {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid request: message field is required and must be a string',
    });
  }

  const message = body.message.trim();
  
  if (!message.length) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid request: message cannot be empty',
    });
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    throw createError({
      statusCode: 400,
      statusMessage: `Invalid request: message exceeds maximum length of ${MAX_MESSAGE_LENGTH} characters`,
    });
  }

  const url = `${TELEGRAM_API_BASE_URL}/bot${token}/sendMessage`;
  
  try {
    const response = await $fetch<TelegramApiResponse>(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: {
        chat_id: chatId,
        text: message,
        disable_notification: false,
        disable_web_page_preview: false,
        parse_mode: 'Markdown',
      },
    });

    if (!response.ok) {
      throw new Error(response.description || 'Unknown Telegram API error');
    }

    return { 
      success: true, 
      messageId: response.result?.message_id,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    console.error('[Telegram API] Failed to send message:', {
      error: errorMessage,
      chatId,
    });

    throw createError({
      statusCode: 500,
      statusMessage: `Failed to send Telegram message: ${errorMessage}`,
    });
  }
});
