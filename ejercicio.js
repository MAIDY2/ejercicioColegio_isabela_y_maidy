let colegio = {
  estudiantes: [
    {
      nombre: "Kevin",
      edad: 19,
      materias: [
        { nombre: "historia", nota: 4.2 },
        { nombre: "biologia", nota: 3.8 }
      ]
    },
    {
      nombre: "Isabela",
      edad: 18,
      materias: [
        { nombre: "matematicas", nota: 4.8 },
        { nombre: "ingles", nota: 5.0 }
      ]
    },
    {
      nombre: "David",
      edad: 22,
      materias: [
        { nombre: "sociales", nota: 3.2 },
        { nombre: "informatica", nota: 4.3 }
      ]
    }
  ]
};

colegio.estudiantes.forEach((e) => {
  let sum = 0;

  e.materias.forEach((m) => {
    sum += m.nota;
  });

  let promedio = sum / e.materias.length;

  console.log("Estudiante:", e.nombre);
  console.log("Promedio:", promedio);
});