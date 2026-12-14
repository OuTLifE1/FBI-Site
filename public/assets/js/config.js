window.FBI_CONFIG = {
  BRAND: 'FBI',
  BRAND_FULL: 'FEDERAL BUREAU OF INVESTIGATION',
  EMAIL_DOMAIN: '@fbi.gov',
  LEGACY_DOMAIN: '@ftd.gov',

  ADMIN: {
    email: '11@fbi.gov',
    password: '11',
    name: 'System Administrator',
    rank: 'Director'
  },

  MOJ: {
    email: 'moj@fbi.gov',
    passHash: 'dc0c82a81289488d77b3ec09a858e6389074c160865182079a7b04d877cc0b0a',
    name: '𝗠𝗶𝗻𝗶𝘀𝘁𝗲𝗿 𝗼𝗳 𝗝𝘂𝘀𝘁𝗶𝗰𝗲',
    rank: 'Minister of Justice'
  },

  RANKS: [
    'Director',
    'Deputy Director',
    'Associate Deputy Director',
    'Executive Assistant Director',
    'Assistant Director',
    'Deputy Assistant Director',
    'Special Agent in Charge (SAC)',
    'Assistant Special Agent in Charge (ASAC)',
    'Supervisory Special Agent (SSA)',
    'Senior Special Agent',
    'Special Agent'
  ],

  COMMAND_RANKS: [
    'Director',
    'Deputy Director',
    'Associate Deputy Director',
    'Executive Assistant Director'
  ],

  COLLECTIONS: {
    users: 'police_users',
    cases: 'police_cases',
    wanted: 'police_wanted',
    civilians: 'police_civilians',
    duty: 'police_duty',
    markers: 'police_markers',
    nodes: 'police_nodes',
    links: 'police_links',
    logs: 'police_logs',
    tasks: 'police_tasks',
    taskfiles: 'police_taskfiles'
  },

  FIREBASE: {
    apiKey: 'YOUR_API_KEY',
    authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_PROJECT_ID.firebasestorage.app',
    messagingSenderId: 'YOUR_SENDER_ID',
    appId: 'YOUR_APP_ID'
  },

  LOGO_PRIMARY: 'assets/img/fbi_seal.png',
  LOGO_FALLBACK: 'assets/img/logo.png',

  MAP_URLS: [
    'assets/img/map.jpg',
    'assets/img/map.png'
  ],

  DISCORD_INVITE: 'https://discord.gg/ol-0',
  SERVER_NAME: 'OuTLiFeRP',

  DEV: { by: 'Dev By SaadEx', discord: '0j.e' }
};
