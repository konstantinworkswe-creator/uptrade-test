import { http, HttpResponse } from 'msw';
import { type User } from '../../entities/user/types';

const mockUsers: User[] = [
  {
    id: 1,
    email: 'ivan.petrov@example.com',
    first_name: 'Ivan',
    last_name: 'Petrov',
    avatar: 'https://reqres.in/img/faces/1-image.jpg'
  },
  {
    id: 2,
    email: 'dmitry.sidorov@example.com',
    first_name: 'Dmitry',
    last_name: 'Sidorov',
    avatar: 'https://reqres.in/img/faces/2-image.jpg'
  },
  {
    id: 3,
    email: 'alexander.kozlov@example.com',
    first_name: 'Alexander',
    last_name: 'Kozlov',
    avatar: 'https://reqres.in/img/faces/3-image.jpg'
  },
  {
    id: 4,
    email: 'sergey.volkov@example.com',
    first_name: 'Sergey',
    last_name: 'Volkov',
    avatar: 'https://reqres.in/img/faces/4-image.jpg'
  },
  {
    id: 5,
    email: 'andrey.morozov@example.com',
    first_name: 'Andrey',
    last_name: 'Morozov',
    avatar: 'https://reqres.in/img/faces/5-image.jpg'
  },
  {
    id: 6,
    email: 'mikhail.lebedev@example.com',
    first_name: 'Mikhail',
    last_name: 'Lebedev',
    avatar: 'https://reqres.in/img/faces/6-image.jpg'
  },
  {
    id: 7,
    email: 'vladimir.sokolov@example.com',
    first_name: 'Vladimir',
    last_name: 'Sokolov',
    avatar: 'https://reqres.in/img/faces/7-image.jpg'
  },
  {
    id: 8,
    email: 'nikolay.popov@example.com',
    first_name: 'Nikolay',
    last_name: 'Popov',
    avatar: 'https://reqres.in/img/faces/8-image.jpg'
  },
  {
    id: 9,
    email: 'yuri.kovalev@example.com',
    first_name: 'Yuri',
    last_name: 'Kovalev',
    avatar: 'https://reqres.in/img/faces/9-image.jpg'
  },
  {
    id: 10,
    email: 'anton.novikov@example.com',
    first_name: 'Anton',
    last_name: 'Novikov',
    avatar: 'https://reqres.in/img/faces/10-image.jpg'
  },
  {
    id: 11,
    email: 'oleg.fedorov@example.com',
    first_name: 'Oleg',
    last_name: 'Fedorov',
    avatar: 'https://reqres.in/img/faces/11-image.jpg'
  },
  {
    id: 12,
    email: 'pavel.medvedev@example.com',
    first_name: 'Pavel',
    last_name: 'Medvedev',
    avatar: 'https://reqres.in/img/faces/12-image.jpg'
  }
];

export const userHandlers = [
  http.get('/api/users', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const per_page = parseInt(url.searchParams.get('per_page') || '6');
    const search = url.searchParams.get('search') || '';
    
    let filteredUsers = mockUsers;
    if (search.trim()) {
      const searchLower = search.toLowerCase();
      filteredUsers = mockUsers.filter(user => {
        const fullName = `${user.first_name} ${user.last_name}`.toLowerCase();
        const email = user.email.toLowerCase();
        return fullName.includes(searchLower) || email.includes(searchLower);
      });
    }
    
    const startIndex = (page - 1) * per_page;
    const endIndex = startIndex + per_page;
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
    
    const total_pages = Math.ceil(filteredUsers.length / per_page);
    
    return HttpResponse.json({
      page,
      per_page,
      total: filteredUsers.length,
      total_pages,
      data: paginatedUsers
    });
  }),
  
  http.get('/api/users/:id', ({ params }) => {
    const id = parseInt(params.id as string);
    
    const user = mockUsers.find(u => u.id === id);
    
    if (!user) {
      return new HttpResponse(
        JSON.stringify({ message: 'Пользователь не найден' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    return HttpResponse.json({
      data: user
    });
  }),
  
  http.put('/api/users/:id', async ({ params, request }) => {
    const id = parseInt(params.id as string);
    const userData = await request.json() as User;
    
    if (Math.random() < 0.5) {
      return new HttpResponse(
        JSON.stringify({ message: 'Ошибка сервера при обновлении пользователя' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    const userIndex = mockUsers.findIndex(u => u.id === id);
    if (userIndex === -1) {
      return new HttpResponse(
        JSON.stringify({ message: 'Пользователь не найден' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    mockUsers[userIndex] = { ...userData, id };
    
    return HttpResponse.json({
      updatedAt: new Date().toISOString()
    });
  })
];
