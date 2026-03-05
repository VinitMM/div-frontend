import api from "./api";

export const getProfile = async () => {
  return await api.get("/profile");
};

export const changePassword = async (oldPassword, newPassword) => {
  return await api.put("/change-password", {
    oldPassword,
    newPassword,
  });
};