import axios from 'axios';

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError<unknown>(error)) {
    const status = error.response?.status;
    if (status === 401 || status === 403) return 'Проверьте доступ к каталогу и ключ RAWG.';
    if (status) return `Сервер вернул ошибку (${status}).`;
    return 'Не удалось связаться с сервером.';
  }
  return error instanceof Error ? error.message : 'Неизвестная ошибка.';
}
