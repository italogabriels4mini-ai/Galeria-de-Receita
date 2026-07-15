// ============================================================
// TODO 1: Configurar o Multer para upload de imagens
// ============================================================
// Importar multer e path
//
// Criar diskStorage:
//   destination: "uploads/"
//   filename: Date.now() + random + extensao (path.extname)
//
// Criar fileFilter:
//   aceitar: image/jpeg, image/png, image/gif, image/webp
//   rejeitar: cb(new Error("Tipo nao permitido"), false)
//
// Exportar:
//   export const upload = multer({ storage, fileFilter, limits: { fileSize: 5*1024*1024 } });
// ============================================================

import multer from "multer";
import path from "path";
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const nome = Date.now() + path.extname(file.originalname);
    cb(null, nome);
  }
});

const fileFilter: multer.Options["fileFilter"] = (req, file, cb) => {
  const tiposPermitidos = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp"
  ];

  if (tiposPermitidos.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Tipo nao permitido"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

export default upload;
