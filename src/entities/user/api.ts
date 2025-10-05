import { baseApi } from '../../shared/api';
import { type ApiResponse, type PaginatedResponse } from '../../shared/api/types';
import { type User, type UpdateUserResponse } from './types';
import { API_DEFAULTS } from '../../shared/config';

export const userApi = {
  getUsers: async (page: number = 1, per_page: number = API_DEFAULTS.DEFAULT_PER_PAGE, search?: string): Promise<PaginatedResponse<User>> => {
    const params = new URLSearchParams({
      page: page.toString(),
      per_page: per_page.toString(),
    });
    
    if (search && search.trim()) {
      params.append('search', search.trim());
    }
    
    const response = await baseApi.get(`/users?${params.toString()}`);
    return response.data;
  },

  getUserById: async (id: number): Promise<ApiResponse<User>> => {
    const response = await baseApi.get(`/users/${id}`);
    return response.data;
  },

  updateUser: async (user: User): Promise<UpdateUserResponse> => {
    const response = await baseApi.put(`/users/${user.id}`, user);
    return response.data;
  },
};
