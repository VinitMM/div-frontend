let identityData = null;

export const createIdentity = async (data) => {
  identityData = data;
  return identityData;
};

export const getIdentity = async () => {
  return identityData;
};

export const updateIdentity = async (data) => {
  identityData = data;
  return identityData;
};

export const deleteIdentity = async () => {
  identityData = null;
  return true;
};