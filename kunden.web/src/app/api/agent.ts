import axios, { AxiosResponse } from 'axios';
import { LoginUser } from '../models/loginUser';
import { RegisterUser } from '../models/registerUser';

axios.defaults.baseURL = 'http://localhost:5199/api';

const responseBody = <T>(response: AxiosResponse<T>) => response.data;

const requests = {
   get: <T>(url: string) => axios.get<T>(url).then(responseBody),
   post: <T>(url: string, body: {}) => axios.post<T>(url, body).then(responseBody),
   put: <T>(url: string, body: {}) => axios.put<T>(url, body).then(responseBody),
   del: <T>(url: string, body: {}) => axios.delete<T>(url, body).then(responseBody)
}

const Authentication = {
   create: (user: RegisterUser) => requests.post<void>('/auth/register', user),
   login: (loginUser: LoginUser) => requests.post<void>('/auth/login', loginUser)
}

const agent = {
   Authentication
}

export default agent;