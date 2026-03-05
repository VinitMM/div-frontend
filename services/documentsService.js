let documents = [];

export const uploadDocument = async (doc) => {
  documents.push({ id: Date.now(), name: doc.name });
  return { message: "Uploaded" };
};

export const getDocuments = async () => {
  return documents;
};

export const deleteDocument = async (id) => {
  documents = documents.filter((doc) => doc.id !== id);
  return true;
};