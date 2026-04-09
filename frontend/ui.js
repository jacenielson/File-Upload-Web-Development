import { GetData, UploadProfilePicture, GetPictures } from "./service.js";

console.log(await GetData());

const renderPictureList = async () => {
  const pictures = await GetPictures();

  const listElement = document.createElement("ul");

  pictures.forEach((p) => {
    const itemElement = document.createElement("li");
    itemElement.textContent = p;
    const imageElement = document.createElement("img");
    imageElement.src = `http://localhost:5071/picture/${p}`;
    itemElement.append(imageElement);
    listElement.appendChild(itemElement);
  });
  const pictureListContainerElement = document.getElementById(
    "pictureListContainer",
  );
  pictureListContainerElement.replaceChildren();
  pictureListContainerElement.append(listElement);
};

const formElement = document.getElementById("fileUploadForm");
formElement.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fileUploadElement = document.getElementById("fileUploadInput");
  const file = fileUploadElement.files[0];
  console.log(file);
  await UploadProfilePicture(file);
  formElement.reset();
});

renderPictureList();
