// Definición de roles y permisos del sistema Comadre
export const ROLES = {
  ADMIN: 'Admin',     // Control total, moderación de trueques
  USUARIO: 'Usuario', // Publicación y gestión de artículos propios
  AUDITOR: 'Auditor'  // Solo lectura de métricas y transparencia
};

export const validarPermiso = (rolActual: string, rolRequerido: string) => {
  return rolActual === rolRequerido || rolActual === ROLES.ADMIN;
};