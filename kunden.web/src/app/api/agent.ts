import axios, { AxiosResponse } from 'axios';
import { User } from './../models/user';

axios.defaults.baseURL = 'http://localhost:7199/api';

const responseBody = <T>(response: AxiosResponse<T>) => response.data;

const requests = {
   get: <T>(url: string) => axios.get<T>(url).then(responseBody),
   post: <T>(url: string, body: {}) => axios.post<T>(url, body).then(responseBody),
   put: <T>(url: string, body: {}) => axios.put<T>(url, body).then(responseBody),
   del: <T>(url: string, body: {}) => axios.delete<T>(url, body).then(responseBody)
}

const Users = {
   create: (user: User) => requests.post<void>('/users', user)
}

const agent = {
   Users
}

export default agent;