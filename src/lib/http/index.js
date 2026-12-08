import TokenManager from "./TokenManager";
import HttpClient from "./HttpClient";

const BASE_URL = import.meta.env.VITE_API_URL;

const tokenManager = new TokenManager(BASE_URL);
const client = new HttpClient(BASE_URL, tokenManager);

const httpClient = (endpoint, options = {}) =>
  client.request(endpoint, options);

export { HttpClient, TokenManager, client };
export default httpClient;
