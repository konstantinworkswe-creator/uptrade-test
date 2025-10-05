import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { userApi } from './api';
import { type User } from './types';
import { type PaginatedResponse } from '../../shared/api/types';
import { useNotifications } from '../../shared/hooks/useCustomNotifications';
import { PAGINATION, SEARCH } from '../../shared/config';
import { type AppError } from '../../shared/types/errors';

export const useUsers = (page: number = 1, search?: string) => {
  return useQuery<PaginatedResponse<User>>({
    queryKey: ['users', page, search],
    queryFn: () => userApi.getUsers(page, PAGINATION.DEFAULT_PAGE_SIZE, search),
    retry: (failureCount, error: unknown) => {
      const appError = error as AppError;
      if (appError?.type === 'VALIDATION' || appError?.type === 'UNAUTHORIZED' || appError?.type === 'FORBIDDEN') {
        return false;
      }
      return failureCount < 2;
    },
  });
};

export const useUser = (id: number) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => userApi.getUserById(id),
    enabled: !!id,
    retry: (failureCount, error: unknown) => {
      const appError = error as AppError;
      if (appError?.type === 'VALIDATION' || appError?.type === 'UNAUTHORIZED' || appError?.type === 'FORBIDDEN' || appError?.type === 'NOT_FOUND') {
        return false;
      }
      return failureCount < 2;
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (user: User) => 
      userApi.updateUser(user),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      showSuccess('Пользователь успешно обновлен');
    },
    onError: (error: unknown) => {
      const appError = error as AppError;
      showError(`Ошибка обновления пользователя: ${appError?.message || 'Неизвестная ошибка'}`);
    },
  });
};

export const useDebouncedSearch = (value: string, delay: number = SEARCH.DEBOUNCE_DELAY) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export const useUsersSearch = (page: number = PAGINATION.DEFAULT_PAGE, searchQuery: string = '') => {
  const debouncedSearch = useDebouncedSearch(searchQuery);
  const { data, isLoading, error, isFetching, isError } = useUsers(page, debouncedSearch);

  const response: PaginatedResponse<User> = data || {
    data: [],
    total: 0,
    total_pages: 0,
    page: 1,
    per_page: PAGINATION.DEFAULT_PAGE_SIZE
  };

  const isActuallyLoading = isLoading || isFetching;


  return {
    users: response.data || [],
    isLoading: isActuallyLoading,
    error: isError ? error : null,
    isError,
    hasResults: (response.data || []).length > 0,
    totalResults: response.total,
    totalPages: Math.max(1, response.total_pages || 1),
    currentPage: response.page || 1
  };
};
