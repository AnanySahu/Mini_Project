export const getLoggedInUser = () => {
  if (typeof window !== "undefined") {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  }
  return null;
};

export const logoutUser = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user");
  }
};
