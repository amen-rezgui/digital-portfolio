export const getImagePath = (path) => {
  // Utilise BASE_URL qui est '/' en dev et '/MyDigitalResume/' en prod
  const base = import.meta.env.BASE_URL
  const cleanPath = path.replace(/^\//, '')
  return `${base}${cleanPath}`
}
