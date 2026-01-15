import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080', // Spring Boot backend
});

export const getPosts = () => API.get('/posts');
export const createPost = (post) => API.post('/posts', post);
