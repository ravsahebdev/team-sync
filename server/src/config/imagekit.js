const Imagekit = require("imagekit");
const ApiError = require("../utils/ApiError");

let storageInstance = null;

const isImageKitConfigured = () => {
  const { IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, IMAGEKIT_URL_END } =
    process.env;

  return Boolean(
    IMAGEKIT_PUBLIC_KEY?.trim() &&
      IMAGEKIT_PRIVATE_KEY?.trim() &&
      IMAGEKIT_URL_END?.trim(),
  );
};

const getStorageInstance = () => {
  if (storageInstance) return storageInstance;

  const { IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, IMAGEKIT_URL_END } =
    process.env;

  if (!isImageKitConfigured()) {
    throw new ApiError(500, "ImageKit is not configured on the server.");
  }

  storageInstance = new Imagekit({
    publicKey: IMAGEKIT_PUBLIC_KEY.trim(),
    privateKey: IMAGEKIT_PRIVATE_KEY.trim(),
    urlEndpoint: IMAGEKIT_URL_END.trim(),
  });

  return storageInstance;
};

const sendFiles = async (file, fileName) => {
  const options = {
    file,
    fileName,
    folder: "teamSync",
  };

  return await getStorageInstance().upload(options);
};

sendFiles.isImageKitConfigured = isImageKitConfigured;

module.exports = sendFiles;
