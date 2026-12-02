import axios, { AxiosError, AxiosResponse } from 'axios';
import { Customer, CustomerSearchResult } from '../models/customer';
import { LoginUser } from '../models/loginUser';
import { RegisterUser } from '../models/registerUser';
import { store } from '../stores/store';
import { CustomerFormInput, CustomerRateInput } from './../models/customer';

axios.defaults.baseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:5199/api';

const responseBody = <T>(response: AxiosResponse<T>) => response.data;

const sleep = (delay: number) => {
   return new Promise((resolve) => {
      setTimeout(resolve, delay)
   })
}

axios.interceptors.request.use(config => {
   const token = store.commonStore.token;
   if (token) config.headers!.Authorization = `Bearer ${token}`;
   return config;
});

axios.interceptors.response.use(async res => {
   await sleep(1000);
   return res;
}, (error: AxiosError) => {
   const { data, status, config } = error.response!;
   switch (status) {
      case 400:
         if (config.method === 'get' && data.errors.hasOwnProperty('id')) {
            // Move to NotFound component
         }
         if (data.errors) {
            const modalStateErrors = [];
            for (const key in data.errors) {
               if (data.errors[key]) {
                  modalStateErrors.push(data.errors[key])
               }
            }
            throw modalStateErrors.flat();
         }
         break;
      case 401:
         // toast.error('Unauthorized');
         break;
      case 404:
         // Move to not found
         break;
      case 500:
         // server error store
         break;
   }
   return Promise.reject(error);
})

const requests = {
   get: <T>(url: string) => axios.get<T>(url).then(responseBody),
   post: <T>(url: string, body: {}) => axios.post<T>(url, body).then(responseBody),
   put: <T>(url: string, body: {}) => axios.put<T>(url, body).then(responseBody),
   del: <T>(url: string, body: {}) => axios.delete<T>(url, body).then(responseBody)
}

const Authentication = {
   create: (user: RegisterUser) => requests.post<void>('/auth/register', user),
   login: (loginUser: LoginUser) => requests.post<string>('/auth/login', loginUser)
}

const Customers = {
   getAll: () => requests.get<Customer[]>('/customers/getAll'),
   details: (irn: string) => requests.get<CustomerFormInput>(`customers/${irn}`),
   search: (searchKeys: URLSearchParams) => axios.get<CustomerSearchResult[]>('/customersearch/search', { params: searchKeys }).then(responseBody),
   delete: (irn: string) => axios.delete<void>(`/customers/${irn}`),
   create: (customer: Customer) => axios.post<void>('/customers', customer),
   update: (irn: string, customer: Customer) => axios.put<void>(`/customers/${irn}`, customer)
}

const CustomerScore = {
   create: (rate: CustomerRateInput) => requests.post<CustomerRateInput>('/CustomersRates', rate)
}

const agent = {
   Authentication,
   Customers,
   CustomerScore
}

export default agent;