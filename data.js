// ============================================
// DATOS DE CONFIGURACIÓN - HSJD
// Estructura CORRECTA con turnos reales
// ============================================

// IMPORTANTE: Ahora las secciones son las áreas principales
// y los turnos son las subáreas con horarios reales

// Lista completa de empleados (167 personas) - NOMBRES LIMPIOS
window.EMPLEADOS = [
  "Dra. Nidia Lobo",
  "Dra. Dayana Álvarez",
  "Dr. Randall Torres",
  "Dra. Rocío Quesada",
  "Dra. Adriana Gamboa",
  "Alexander Rodríguez",
  "Dannia Villalobos",
  "Esteban Ugalde",
  "Juan Mora",
  "Sofia Navarro",
  "Karen Astua",
  "Fabián González",
  "Joselyn Salazar",
  "Dra. Karla Gómez",
  "Moises Baca",
  "Diana Padilla",
  "Luis Ramírez",
  "Juan Pablo Quesada",
  "Joel Rodríguez",
  "Dagoberto Matarrita",
  "Keysha Sánchez",
  "Marietta Rivas",
  "Johan Bustos",
  "Dra. Maricela García",
  "Naomi Esquivel",
  "Jorge Marín",
  "Jorge Valverde",
  "Sebastián Quesada",
  "Dr. Diego Molina",
  "Dr. Josué Solano",
  "Dra. Luisa Vindas",
  "Dr. Rodrigo Quesada",
  "Dr. Geovanny Zeledón",
  "Dra. Laura Saldarriaga",
  "Dra. Pamela Mora",
  "Jessica Calderon",
  "Vanessa Hernandez",
  "Fabian Lopez",
  "Luis Zúñiga",
  "Lourdes Vargas",
  "Melissa García",
  "Silvia Goussen",
  "Dr. Francisco Rodríguez",
  "Dr. Diego Morazán",
  "Dr. Marvin Durán",
  "Dra. Pamela Serrano",
  "Dr. Carlos Varela",
  "Dra. Alissa Rodríguez",
  "Dra. Jimena Sánchez",
  "Dra. Priscilla Orlich",
  "Dra. Silvia Araya",
  "Dra. Rocío Rodríguez",
  "Yerlin Avellán",
  "Katherine Pereira",
  "Norma Huamani",
  "Diana Contreras",
  "Steven Obando",
  "María Venegas",
  "Jesus Solís",
  "Cristina Jiménez",
  "Josue Rivera",
  "Leticia Morales",
  "Diandra Ortiz",
  "Michael Venegas",
  "Dra. Ana Lucía Zamora",
  "Dr. Paul Murillo",
  "Danny Ramírez",
  "Dra. Elvira Segura",
  "Dr. Carlos Espinoza",
  "Dr. Alberto Quirós",
  "Dra. Isabel Ramírez",
  "Dra. Samantha Jiménez",
  "Dra. Paola Sánchez",
  "Dra. Carol Hidalgo",
  "Yeison Zamora",
  "Manuel Herrera",
  "Melissa Dennis",
  "Keiry Espinoza",
  "José Andrés Cespedes",
  "Daniel Zapata",
  "Alejandra Álvarez",
  "Felicia Mora",
  "Noelia Matamoros",
  "Silvia Masís",
  "Juan Carlos Ruiz",
  "Edgar Arias",
  "Marta Ramírez",
  "Evelyn Fernandez",
  "Yosseth Acuña",
  "Vanessa Ovares",
  "Gina de la O",
  "Ana Isabel Alvarez",
  "Jose Cascante",
  "Eilyn Cortes",
  "Dra. Ana Lucia Valerin",
  "Dr. Andony Cordero",
  "Dra. Nancy Castrillo",
  "Dr. Milton Mendoza",
  "Dra. Carmen Cabalceta",
  "Dra. Georgina Jimenez",
  "Marcia Vásquez",
  "Kassia Zuñiga",
  "Daniela Solis",
  "Freddy Rojas",
  "Michael Jiménez",
  "Norbel Herrera",
  "Mauricio Méndez",
  "Deilyn Morales",
  "Dr. Armando Solano",
  "Luis Solano",
  "Gloriana Viquez",
  "Andrés Torres",
  "Deylin Morales",
  "Paul Barrantes",
  "Dr. Víctor González",
  "Dra. Patricia González",
  "Dr. Sergio Bermúdez",
  "Dra. Noelia López",
  "Jonathan Morales",
  "Ricardo Brenes",
  "Emmanuel Abad",
  "Vanessa Bolaños",
  "Dr. Jonathan Rojas",
  "Arelys Villalobos",
  "Alba Lira",
  "Florencia Sánchez",
  "Dagoberto Matarrita", // Nombre duplicado
  "Karolina Orozco",
  "Dra. Libia Gamboa",
  "Alejandro Zeledon",
  "Jonathan Rojas", // Nombre duplicado
  "Mariana Chacon",
  "Fabio Hernández",
  "Dr. Carlos Solano",
  "Dra. Jimena Casasola",
  "Oscar Azofeifa",
  "Dr. Oscar Guevara",
  "Dra. Melissa Carazo",
  "Dra. Karolina Fallas",
  "Dra. Melissa Zamora",
  "Dra. Rocío Quesada", // Nombre duplicado
  "Dra. Alexa Marín",
  "Dra. Gloriana Escalante",
  "Dra. Carol Hidalgo", // Nombre duplicado
  "Alejandra Ramírez",
  "Nidia Calvo",
  "Xinia Arrieta",
  "Adriana Matamoros",
  "Daylin Fonseca",
  "Sally Torres",
  "Dra. Elizabeth Rojas",
  "Dra. Nicole Vargas",
  "Dra. Paola Sánchez", // Nombre duplicado
  "Dra. María José Corrales",
  "Dra. Silvia Araya", // Nombre duplicado
  "Dra. Mónica Flores",
  "Dra. Sharon Maynard",
  "Dra. Natalia Hernández",
  "Nicole Acuña",
  "Mariela Delgado",
  "Fernanda Cedeño",
  "Dr. Pamela Loaiza",
  "Dr. Vernon Rojas",
  "Licda. María Luisa Jiménez"
];

// Lista de secciones/áreas del laboratorio (11 áreas principales)
window.SECCIONES = [
  "Banco de Sangre",
  "Biología Molecular",
  "Dirección de Laboratorio Clínico",
  "Emergencias",
  "Gestión de Calidad",
  "Hematología",
  "Hormonas y Marcadores Tumorales",
  "Inmunología",
  "Microbiología",
  "Química Clínica",
  "Unidad Preanalítica"
];

// Turnos reales por sección
window.SUBS_MAP = {
  "Banco de Sangre": [
    "6am-3pm",
    "1pm-10pm",
    "10pm-7am"
  ],
  "Biología Molecular": [
    "6am-3pm"
  ],
  "Dirección de Laboratorio Clínico": [
    "Turno Único"
  ],
  "Emergencias": [
    "6am-3pm",
    "1pm-10pm",
    "10pm-7am"
  ],
  "Gestión de Calidad": [
    "Turno Único"
  ],
  "Hematología": [
    "6am-3pm",
    "1pm-10pm (Lab Central)",
    "1pm-10pm (Emergencias)"
  ],
  "Hormonas y Marcadores Tumorales": [
    "Turno Único"
  ],
  "Inmunología": [
    "6am-3pm",
    "1pm-10pm"
  ],
  "Microbiología": [
    "6am-3pm",
    "1pm-10pm"
  ],
  "Química Clínica": [
    "6am-3pm",
    "1pm-10pm"
  ],
  "Unidad Preanalítica": [
    "Turno Único"
  ]
};

// Cupos sugeridos por sección y turno (usado para auto-generar, NO obligatorio)
window.CUPOS_SUGERIDOS = {
  "Química Clínica": {
    "6am-3pm": 12,
    "1pm-10pm": 5
  },
  "Hematología": {
    "6am-3pm": 10,
    "1pm-10pm (Lab Central)": 1,
    "1pm-10pm (Emergencias)": 1
  },
  "Inmunología": {
    "6am-3pm": 16,
    "1pm-10pm": 3
  },
  "Microbiología": {
    "6am-3pm": 17,
    "1pm-10pm": 2
  },
  "Banco de Sangre": {
    "6am-3pm": 18,
    "1pm-10pm": 5,
    "10pm-7am": 1
  },
  "Emergencias": {
    "6am-3pm": 5,
    "1pm-10pm": 4,
    "10pm-7am": 5
  },
  "Unidad Preanalítica": {
    "Turno Único": 8
  },
  "Hormonas y Marcadores Tumorales": {
    "Turno Único": 12
  },
  "Biología Molecular": {
    "6am-3pm": 8
  },
  "Gestión de Calidad": {
    "Turno Único": 4
  },
  "Dirección de Laboratorio Clínico": {
    "Turno Único": 3
  }
};

// Colores por sección (formato hexadecimal)
window.SECTION_COLORS = {
  "Química Clínica": "#3b82f6",
  "Hematología": "#ef4444",
  "Inmunología": "#10b981",
  "Microbiología": "#f59e0b",
  "Banco de Sangre": "#dc2626",
  "Emergencias": "#8b5cf6",
  "Unidad Preanalítica": "#06b6d4",
  "Hormonas y Marcadores Tumorales": "#ec4899",
  "Biología Molecular": "#14b8a6",
  "Gestión de Calidad": "#84cc16",
  "Dirección de Laboratorio Clínico": "#6366f1"
};

// ============================================
// INFORMACIÓN DE TURNOS
// ============================================

/*
ESTRUCTURA DE TURNOS:

Áreas con 3 turnos (24 horas):
├─ Banco de Sangre
│  ├─ 6am-3pm (14 personas)
│  ├─ 1pm-10pm (6 personas)
│  └─ 10pm-7am (2 personas)
│
└─ Emergencias
   ├─ 6am-3pm (7 personas)
   ├─ 1pm-10pm (6 personas)
   └─ 10pm-7am (5 personas)

Áreas con 2 turnos:
├─ Química Clínica
│  ├─ 6am-3pm (13 personas)
│  └─ 1pm-10pm (5 personas)
│
├─ Hematología
│  ├─ 6am-3pm (12 personas)
│  └─ 1pm-10pm (2 personas)
│
├─ Inmunología
│  ├─ 6am-3pm (22 personas)
│  └─ 1pm-10pm (4 personas)
│
└─ Microbiología
   ├─ 6am-3pm (25 personas)
   └─ 1pm-10pm (2 personas)

Áreas con turno único:
├─ Unidad Preanalítica (10 personas)
├─ Hormonas y Marcadores Tumorales (14 personas)
├─ Biología Molecular (11 personas)
├─ Gestión de Calidad (4 personas)
└─ Dirección de Laboratorio Clínico (3 personas)

TOTAL: 167 trabajadores en 11 áreas
*/

// ============================================
// PERSONALIZACIÓN
// ============================================

/*
Si necesitas cambiar los nombres de los turnos:

window.SUBS_MAP["Química Clínica"] = ["Mañana", "Tarde"];
window.SUBS_MAP["Banco de Sangre"] = ["Mañana", "Tarde", "Noche"];

Si necesitas cambiar colores:

window.SECTION_COLORS["Microbiología"] = "#ff6b6b";

Generador de colores: https://coolors.co
*/
