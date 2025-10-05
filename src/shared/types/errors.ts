export const ErrorType = {
  NETWORK: 'NETWORK',
  VALIDATION: 'VALIDATION',
  NOT_FOUND: 'NOT_FOUND',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  SERVER: 'SERVER',
  UNKNOWN: 'UNKNOWN',
} as const;

export type ErrorType = typeof ErrorType[keyof typeof ErrorType];

export interface ApiError {
  type: ErrorType;
  message: string;
  code?: number;
  details?: any;
  timestamp: string;
}

export interface ValidationError {
  field: string;
  message: string;
}

export class AppError extends Error {
  public readonly type: ErrorType;
  public readonly code?: number;
  public readonly details?: any;
  public readonly timestamp: string;

  constructor(
    message: string,
    type: ErrorType = ErrorType.UNKNOWN,
    code?: number,
    details?: any
  ) {
    super(message);
    this.name = 'AppError';
    this.type = type;
    this.code = code;
    this.details = details;
    this.timestamp = new Date().toISOString();
  }

  static fromApiError(error: any): AppError {
    if (error.response) {
      const status = error.response.status;
      const message = error.response.data?.message || error.message || 'Ошибка сервера';
      
      let type: ErrorType;
      switch (status) {
        case 400:
          type = ErrorType.VALIDATION;
          break;
        case 401:
          type = ErrorType.UNAUTHORIZED;
          break;
        case 403:
          type = ErrorType.FORBIDDEN;
          break;
        case 404:
          type = ErrorType.NOT_FOUND;
          break;
        case 500:
        case 502:
        case 503:
          type = ErrorType.SERVER;
          break;
        default:
          type = ErrorType.UNKNOWN;
      }

      return new AppError(message, type, status, error.response.data);
    }

    if (error.request) {
      return new AppError(
        'Ошибка сети. Проверьте подключение к интернету.',
        ErrorType.NETWORK
      );
    }

    return new AppError(
      error.message || 'Произошла неизвестная ошибка',
      ErrorType.UNKNOWN
    );
  }
}

export const getErrorMessage = (error: ErrorType): string => {
  const messages: Record<ErrorType, string> = {
    [ErrorType.NETWORK]: 'Ошибка сети. Проверьте подключение к интернету.',
    [ErrorType.VALIDATION]: 'Ошибка валидации данных.',
    [ErrorType.NOT_FOUND]: 'Запрашиваемый ресурс не найден.',
    [ErrorType.UNAUTHORIZED]: 'Необходима авторизация.',
    [ErrorType.FORBIDDEN]: 'Недостаточно прав доступа.',
    [ErrorType.SERVER]: 'Ошибка сервера. Попробуйте позже.',
    [ErrorType.UNKNOWN]: 'Произошла неизвестная ошибка.',
  };

  return messages[error] || messages[ErrorType.UNKNOWN];
};
