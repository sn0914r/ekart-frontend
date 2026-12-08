import { logger } from "@utils/logger";
import useAuthStore from "@app/authStore";

// INFO: Owns HTTP request formatting, execution, error normalization, and routing.

class HttpClient {
  constructor(baseURL, tokenManager) {
    this.baseURL = baseURL;
    this.tokenManager = tokenManager;
  }

  formatRequestBody(body, isFormData) {
    if (!body || isFormData || typeof body === "string") return body;
    return JSON.stringify(body);
  }

  prepareConfig(accessToken, options = {}) {
    const isFormData = options.body instanceof FormData;

    const headers = {
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      ...(!isFormData && { "Content-Type": "application/json" }),
      ...(options.headers || {}),
    };

    return {
      ...options,
      headers,
      credentials: "include",
      body: this.formatRequestBody(options.body, isFormData),
    };
  }

  async parseJSON(response) {
    return await response.json().catch(() => null);
  }

  isTokenExpired(response, data) {
    return (
      response.status === 401 &&
      (data?.errorCode === "INVALID_TOKEN" ||
        (data?.errorCode === "UNAUTHORIZED_ERROR" &&
          data?.message === "Session expired"))
    );
  }

  isErrorResponse(response, data) {
    return !response.ok || (data && data.success === false);
  }

  normalizeError(response, data) {
    const error = new Error(data?.message || "Something went wrong");
    Object.assign(error, {
      message: data?.message || "Something went wrong",
      code: data?.errorCode || "UNKNOWN_ERROR",
      validationErrors: data?.errors || null,
      status: response.status,
    });
    return error;
  }

  handleAuthRedirects(error) {
    if (error.code === "UNAUTHORIZED_ERROR") {
      useAuthStore.getState().clearAuth();
      if (window.location.pathname !== "/auth/login") {
        const currentUrl = encodeURIComponent(
          window.location.pathname + window.location.search,
        );
        window.location.replace(
          `/auth/login?expired=true&redirectTo=${currentUrl}`,
        );
      }
    } else if (error.code === "FORBIDDEN_ERROR") {
      if (window.location.pathname !== "/forbidden") {
        window.location.replace("/forbidden");
      }
    }
  }

  async request(endpoint, options = {}) {
    const { accessToken } = useAuthStore.getState();
    const url = `${this.baseURL}${endpoint}`;
    const config = this.prepareConfig(accessToken, options);

    try {
      const response = await fetch(url, config);
      const responseBody = await this.parseJSON(response);

      // INFO: Handle 401 token expiry via TokenManager
      if (this.isTokenExpired(response, responseBody)) {
        return this.tokenManager.refresh(() => this.request(endpoint, options));
      }

      // INFO: Handle application / server errors
      if (this.isErrorResponse(response, responseBody)) {
        const error = this.normalizeError(response, responseBody);
        this.handleAuthRedirects(error);
        throw error;
      }

      logger.info(`[Success] ${endpoint}`, responseBody);
      return responseBody;
    } catch (error) {
      if (error.name === "TypeError") logger.error("Network Error", error);
      console.log(error.code);
      throw error;
    }
  }
}

export default HttpClient;
