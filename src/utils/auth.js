// Save user to localStorage
export const registerUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};

// Check login status
export const isLoggedIn = () => {
  return !!localStorage.getItem("user");
};

// Login function
export const loginUser = (email, password) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    return true;
  }

  return false;
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem("user");
};
