import axios from 'axios';

// Configuración - CAMBIA ESTA IP
const API_BASE_URL = 'http://192.168.137.1:8080/api'; // Tu IP aquí

const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000, // Timeout corto para fallback rápido
  headers: {
    'Content-Type': 'application/json',
  },
});

// ============================================
// DATOS MOCK PARA CUANDO EL BACKEND NO ESTÉ
// ============================================

// Mock para login exitoso
const mockLoginResponse = {
  id: 1,
  nombres: "Usuario",
  apellidos: "Demo", 
  nombreUsuario: "demo",
  rol: "alumno",
  dni: "12345678",
  edad: 25
};

// Mock para temas
const mockTemas = [
  { idTema: 1, titulo: 'Introducción a los Hidrocarburos', descripcion: 'Conceptos básicos y fundamentales', icono: '📚' },
  { idTema: 2, titulo: 'Alcanos', descripcion: 'Hidrocarburos de cadena abierta saturada', icono: '📚' },
  { idTema: 3, titulo: 'Alquenos', descripcion: 'Hidrocarburos con dobles enlaces', icono: '📚' },
  { idTema: 4, titulo: 'Alquinos', descripcion: 'Hidrocarburos con triples enlaces', icono: '📚' },
  { idTema: 5, titulo: 'Alcoholes', descripcion: 'Clasificación y nomenclatura', icono: '📚' },
];

// Mock para ranking
const mockTopUsers = [
  { rank: 1, name: 'Miriam Sutta', points: 3400, medal: '🥇' },
  { rank: 2, name: 'Rebeca Altamirano', points: 3100, medal: '🥈' },
  { rank: 3, name: 'Maria Medrano Mendoza', points: 2600, medal: '🥉' },
  { rank: 4, name: 'Eliana Huaman', points: 1500, medal: '' },
  { rank: 5, name: 'Daysi Mendoza', points: 1300, medal: '' },
  { rank: 6, name: 'Nayda Cardenas', points: 900, medal: '' },
  { rank: 7, name: 'Penelope Castro', points: 800, medal: '' },
  { rank: 8, name: 'Yessica Sanchez', points: 700, medal: '' },
  { rank: 9, name: 'Claudia Navarro', points: 600, medal: '' },
  { rank: 10, name: 'Teresa Concha', points: 500, medal: '' },
];

// Mock para estadísticas
const mockEstadisticas = {
  usuario: {
    nombre: 'Usuario Demo',
    puntosTotales: 1500,
    nivel: 'Intermedio',
    avatar: 'https://i.pravatar.cc/100?img=5'
  },
  progreso: {
    temasCompletados: 3,
    totalTemas: 8,
    porcentajeCompletado: 37,
    rachaActual: 5,
    mejorRacha: 12
  },
  quizzes: {
    completados: 15,
    puntajePromedio: 75,
    mejorPuntaje: 95,
    tiempoPromedio: '4:30'
  }
};

// ============================================
// INTERCEPTOR INTELIGENTE
// ============================================

let backendDisponible = true; // Estado global del backend

API.interceptors.request.use((config) => {
  console.log(`📡 API Request: ${config.method?.toUpperCase()} ${config.url}`);
  return config;
});

API.interceptors.response.use(
  (response) => {
    backendDisponible = true;
    console.log(`✅ API Success: ${response.status}`);
    return response;
  },
  (error) => {
    console.log(`🔧 Backend no disponible, usando datos mock para: ${error.config?.url}`);
    backendDisponible = false;
    
    const { config } = error;
    
    // Simular respuestas basadas en la URL solicitada
    if (config.url.includes('/auth/login') && config.method === 'post') {
      console.log('🔑 Mock: Login exitoso');
      return Promise.resolve({
        data: mockLoginResponse,
        status: 200,
        statusText: 'OK',
        config: config,
        headers: {}
      });
    }
    
    if (config.url.includes('/auth/register') && config.method === 'post') {
      console.log('👤 Mock: Registro exitoso');
      return Promise.resolve({
        data: "Usuario registrado exitosamente",
        status: 200,
        statusText: 'OK', 
        config: config,
        headers: {}
      });
    }
    
    if (config.url.includes('/temas')) {
      console.log('📚 Mock: Devolviendo temas');
      return Promise.resolve({
        data: mockTemas,
        status: 200,
        statusText: 'OK',
        config: config,
        headers: {}
      });
    }
    
    if (config.url.includes('/estudiantes/top')) {
      console.log('🏆 Mock: Devolviendo ranking');
      return Promise.resolve({
        data: mockTopUsers,
        status: 200,
        statusText: 'OK',
        config: config,
        headers: {}
      });
    }
    
    if (config.url.includes('/estadisticas') || config.url.includes('/progreso')) {
      console.log('📊 Mock: Devolviendo estadísticas');
      return Promise.resolve({
        data: mockEstadisticas,
        status: 200,
        statusText: 'OK',
        config: config,
        headers: {}
      });
    }
    
    // Para otras rutas, devolver error controlado
    return Promise.resolve({
      data: { 
        error: "Backend no disponible",
        message: "La aplicación está funcionando en modo offline con datos de demostración."
      },
      status: 503,
      statusText: 'Service Unavailable',
      config: config,
      headers: {}
    });
  }
);

// Exportar también una función para verificar el estado
export const isBackendAvailable = () => backendDisponible;

export default API;