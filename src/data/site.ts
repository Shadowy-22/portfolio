const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Juan Bautista Aguilar",
  url: host ? `https://${host}` : "http://localhost:3000",
  linkedin: "https://www.linkedin.com/in/juan-bautista-aguilar-01778715b/",
  github: "https://github.com/Shadowy-22",
  englishCertificate: "https://cert.efset.org/tiTNo8",
  // Si queda vacío, no se muestra el enlace "Mail".
  email: "juanbautistaaguilar21@gmail.com",
};
