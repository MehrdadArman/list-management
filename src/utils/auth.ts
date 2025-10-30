const authType = import.meta.env.VITE_AUTH_TYPE;
const username = import.meta.env.VITE_AUTH_USER;
const password = import.meta.env.VITE_AUTH_PASS;
const bearerToken = import.meta.env.VITE_BEARER_TOKEN;

// Helper to build the Authorization header
export const buildAuthHeader = () => {
  switch (authType) {
    case "basic": {
      if (!username || !password) return undefined;
      const encoded = btoa(`${username}:${password}`);
      return `Basic ${encoded}`;
    }
    case "bearer": {
      if (!bearerToken) return undefined;
      return `Bearer ${bearerToken}`;
    }
    default:
      return undefined;
  }
};
