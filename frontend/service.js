export const GetData = async () => {
  const response = await fetch("http://localhost:5071/somedata");
  const data = await response.json();
  return data;
};

export const UploadProfilePicture = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await fetch("http://localhost:5071/profilePicture", {
    method: "POST",
    body: formData,
  });
};
export const GetPictures = async () => {
  const response = await fetch("http://localhost:5071/pictures");
  const data = await response.json();
  return data;
};

export const getPicture = async() => {
    const response = await fetch("http://localhost:5071/picture/index.png");
    const data = await response.json();
    return data;
}
