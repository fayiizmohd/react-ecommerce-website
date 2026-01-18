// Save data to localStorage
export const setLocalData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Get data from localStorage
export const getLocalData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

// Remove a specific key
export const removeLocalData = (key) => {
  localStorage.removeItem(key);
};

// Clear all localStorage
export const clearLocalStorage = () => {
  localStorage.clear();
};
