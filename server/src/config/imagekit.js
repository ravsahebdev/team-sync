const Imagekit = require("imagekit");
const ApiError = require("../utils/ApiError");

let storageInstance = null;

const getStorageInstance = () => {
  if (storageInstance) return storageInstance;

  const { IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, IMAGEKIT_URL_END } =
    process.env;

  if (!IMAGEKIT_PUBLIC_KEY || !IMAGEKIT_PRIVATE_KEY || !IMAGEKIT_URL_END) {
    throw new ApiError(500, "ImageKit is not configured on the server.");
  }

  storageInstance = new Imagekit({
    publicKey: IMAGEKIT_PUBLIC_KEY,
    privateKey: IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: IMAGEKIT_URL_END,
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

module.exports = sendFiles;
