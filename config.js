// =============================================================
//  CONFIGURACIÓN DE SUPABASE
//  Pega aquí los datos de tu proyecto de Supabase:
//  Supabase → tu proyecto → Project Settings → API
//    - "Project URL"           → SUPABASE_URL
//    - "anon public" (API key) → SUPABASE_ANON_KEY
//  La clave "anon" es pública por diseño: se puede subir a GitHub.
//  ¡NUNCA pongas aquí la clave "service_role"!
// =============================================================
window.SUPABASE_URL = "https://mjdihogtwwqsjjiyctyl.supabase.co";
window.SUPABASE_ANON_KEY = "sb_publishable_TXkcd5UEmO3Z41KCX5pr7A_qhNcIdAR";

// Ajustes del juego (puedes cambiarlos)
window.GAME_SETTINGS = {
  segundosPregunta: 60,  // tiempo para colocar el dinero
  segundosTema: 15       // tiempo para elegir tema
};
