export const getTokenWithExpiry = () => {
    const itemStr = localStorage.getItem("token");
    if (!itemStr) return null;
  
    const item = JSON.parse(itemStr);
    const now = new Date();
  
    if (now.getTime() > item.expiry) {
      localStorage.removeItem("token");
      return null;
    }
    return item.value;
  };
  
  export const setTokenWithExpiry = (token, ttl) => {
    const now = new Date();
    const item = {
      value: token,
      expiry: now.getTime() + ttl,
    };
    localStorage.setItem("token", JSON.stringify(item));
  };
  