import multer from "multer";

const stroage = multer.diskStorage({
  filename: function (req, file, callback) {
    callback(null, file.originalname);
  },
});

const upload = multer({ stroage });

export default upload;
