// Sistema de Gestión CampusLands - Versión Junior
const fs = require('fs');
const readline = require('readline');

// Configuración de readline para entrada de consola
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Archivos JSON para persistencia
const ARCHIVOS = {
    campers: 'campers.json',
    trainers: 'trainers.json',
    rutas: 'rutas.json',
    matriculas: 'matriculas.json'
};

// Funciones auxiliares para cargar y guardar datos
function cargarDatos(archivo) {
    try {
        if (fs.existsSync(archivo)) {
            const data = fs.readFileSync(archivo, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.log(`Error cargando ${archivo}:`, error.message);
    }
    return [];
}

function guardarDatos(archivo, datos) {
    try {
        fs.writeFileSync(archivo, JSON.stringify(datos, null, 2));
        console.log('Datos guardados exitosamente');
    } catch (error) {
        console.log('Error guardando datos:', error.message);
    }
}

// Variables globales
let campers = cargarDatos(ARCHIVOS.campers);
let trainers = cargarDatos(ARCHIVOS.trainers);
let rutas = cargarDatos(ARCHIVOS.rutas);
let matriculas = cargarDatos(ARCHIVOS.matriculas);

// Inicializar rutas por defecto si no existen
if (rutas.length === 0) {
    rutas = [
        {
            id: 1,
            nombre: 'NodeJS',
            modulos: ['Fundamentos', 'Programación Web', 'JavaScript', 'MongoDB', 'NodeJS + Express'],
            sgbdPrincipal: 'MongoDB',
            sgbdAlternativo: 'PostgreSQL'
        },
        {
            id: 2,
            nombre: 'Java',
            modulos: ['Fundamentos', 'Programación Web', 'Java', 'MySQL', 'Spring Boot'],
            sgbdPrincipal: 'MySQL',
            sgbdAlternativo: 'PostgreSQL'
        },
        {
            id: 3,
            nombre: 'NetCore',
            modulos: ['Fundamentos', 'Programación Web', 'C#', 'PostgreSQL', 'NetCore'],
            sgbdPrincipal: 'PostgreSQL',
            sgbdAlternativo: 'MySQL'
        }
    ];
    guardarDatos(ARCHIVOS.rutas, rutas);
}

// === MENÚ PRINCIPAL ===
function mostrarMenuPrincipal() {
    console.log('\n=== SISTEMA CAMPUSLANDS ===');
    console.log('1. Coordinador Académico');
    console.log('2. Trainer');
    console.log('3. Camper');
    console.log('4. Reportes');
    console.log('5. Salir');

    rl.question('\nSeleccione una opción: ', (opcion) => {
        switch(opcion) {
            case '1':
                menuCoordinador();
                break;
            case '2':
                menuTrainer();
                break;
            case '3':
                menuCamper();
                break;
            case '4':
                menuReportes();
                break;
            case '5':
                console.log('chao');
                rl.close();
                break;
            default:
                console.log('Opción inválida');
                mostrarMenuPrincipal();
        }
    });
}

// === MÓDULO COORDINADOR ===
function menuCoordinador() {
    console.log('\n=== COORDINADOR ACADÉMICO ===');
    console.log('1. Registrar Camper');
    console.log('2. Registrar Nota Examen Inicial');
    console.log('3. Crear Ruta de Entrenamiento');
    console.log('4. Crear Matrícula');
    console.log('5. Registrar Trainer');
    console.log('6. Volver');

    rl.question('Opción: ', (opcion) => {
        switch(opcion) {
            case '1':
                registrarCamper();
                break;
            case '2':
                registrarNotaInicial();
                break;
            case '3':
                crearRuta();
                break;
            case '4':
                crearMatricula();
                break;
            case '5':
                registrarTrainer();
                break;
            case '6':
                mostrarMenuPrincipal();
                break;
            default:
                console.log('Opción inválida');
                menuCoordinador();
        }
    });
}

function registrarCamper() {
    console.log('\n=== Registro de Camper ===');
    rl.question('Identificación: ', (id) => {
        rl.question('Nombres: ', (nombres) => {
            rl.question('Apellidos: ', (apellidos) => {
                rl.question('Dirección: ', (direccion) => {
                    rl.question('Acudiente: ', (acudiente) => {
                        rl.question('Celular: ', (celular) => {
                            rl.question('Teléfono fijo: ', (fijo) => {
                                const camper = {
                                    identificacion: id,
                                    nombres,
                                    apellidos,
                                    direccion,
                                    acudiente,
                                    telefonos: { celular, fijo },
                                    estado: 'Inscrito',
                                    riesgo: 'Ninguno',
                                    notaInicial: null
                                };
                                campers.push(camper);
                                guardarDatos(ARCHIVOS.campers, campers);
                                console.log('Camper registrado exitosamente');
                                menuCoordinador();
                            });
                        });
                    });
                });
            });
        });
    });
}

function registrarNotaInicial() {
    console.log('\n=== Registrar Nota Examen Inicial ===');
    rl.question('Identificación del camper: ', (id) => {
        const camper = campers.find(c => c.identificacion === id);
        if (!camper) {
            console.log('Camper no encontrado');
            menuCoordinador();
            return;
        }

        rl.question('Nota teórica: ', (notaTeorica) => {
            rl.question('Nota práctica: ', (notaPractica) => {
                const promedio = (parseFloat(notaTeorica) + parseFloat(notaPractica)) / 2;
                camper.notaInicial = { teorica: notaTeorica, practica: notaPractica, promedio };

                if (promedio >= 60) {
                    camper.estado = 'Aprobado';
                    console.log(`Aprobado, Promedio: ${promedio}`);
                } else {
                    console.log(`No aprobado. Promedio: ${promedio}`);
                }

                guardarDatos(ARCHIVOS.campers, campers);
                menuCoordinador();
            });
        });
    });
}

function crearRuta() {
    console.log('\n=== Crear Ruta de Entrenamiento ===');
    rl.question('Nombre de la ruta: ', (nombre) => {
        rl.question('SGBD Principal: ', (principal) => {
            rl.question('SGBD Alternativo: ', (alternativo) => {
                const ruta = {
                    id: rutas.length + 1,
                    nombre,
                    modulos: ['Fundamentos', 'Programación Web', 'Programación Formal', 'Bases de Datos', 'Backend'],
                    sgbdPrincipal: principal,
                    sgbdAlternativo: alternativo
                };
                rutas.push(ruta);
                guardarDatos(ARCHIVOS.rutas, rutas);
                console.log('Ruta creada exitosamente');
                menuCoordinador();
            });
        });
    });
}

function crearMatricula() {
    console.log('\n=== Crear Matrícula ===');
    console.log('Campers aprobados:', campers.filter(c => c.estado === 'Aprobado').map(c => `${c.identificacion} - ${c.nombres}`).join(', '));

    rl.question('ID Camper: ', (idCamper) => {
        console.log('Rutas disponibles:', rutas.map(r => `${r.id} - ${r.nombre}`).join(', '));
        rl.question('ID Ruta: ', (idRuta) => {
            console.log('Trainers:', trainers.map(t => `${t.id} - ${t.nombres}`).join(', '));
            rl.question('ID Trainer: ', (idTrainer) => {
                rl.question('Fecha inicio (YYYY-MM-DD): ', (inicio) => {
                    rl.question('Fecha fin (YYYY-MM-DD): ', (fin) => {
                        rl.question('Salón: ', (salon) => {
                            const matricula = {
                                id: matriculas.length + 1,
                                camperId: idCamper,
                                rutaId: idRuta,
                                trainerId: idTrainer,
                                fechaInicio: inicio,
                                fechaFin: fin,
                                salon,
                                notas: []
                            };

                            const camper = campers.find(c => c.identificacion === idCamper);
                            if (camper) camper.estado = 'Cursando';

                            matriculas.push(matricula);
                            guardarDatos(ARCHIVOS.matriculas, matriculas);
                            guardarDatos(ARCHIVOS.campers, campers);
                            console.log('Matrícula creada exitosamente');
                            menuCoordinador();
                        });
                    });
                });
            });
        });
    });
}

function registrarTrainer() {
    console.log('\n=== Registrar Trainer ===');
    rl.question('ID: ', (id) => {
        rl.question('Nombres: ', (nombres) => {
            rl.question('Especialidad: ', (especialidad) => {
                const trainer = { id, nombres, especialidad, rutas: [] };
                trainers.push(trainer);
                guardarDatos(ARCHIVOS.trainers, trainers);
                console.log('Trainer registrado');
                menuCoordinador();
            });
        });
    });
}

// === MÓDULO TRAINER ===
function menuTrainer() {
    console.log('\n=== TRAINER ===');
    console.log('1. Registrar Notas de Módulo');
    console.log('2. Ver mis Campers');
    console.log('3. Volver');

    rl.question('Opción: ', (opcion) => {
        switch(opcion) {
            case '1':
                registrarNotasModulo();
                break;
            case '2':
                verMisCampers();
                break;
            case '3':
                mostrarMenuPrincipal();
                break;
            default:
                menuTrainer();
        }
    });
}

function registrarNotasModulo() {
    console.log('\n=== Registrar Notas ===');
    rl.question('ID Matrícula: ', (idMat) => {
        const matricula = matriculas.find(m => m.id == idMat);
        if (!matricula) {
            console.log('Matrícula no encontrada');
            menuTrainer();
            return;
        }

        rl.question('Módulo: ', (modulo) => {
            rl.question('Nota teórica (30%): ', (teorica) => {
                rl.question('Nota práctica (60%): ', (practica) => {
                    rl.question('Trabajos/Quizes (10%): ', (trabajos) => {
                        const notaFinal = (parseFloat(teorica) * 0.3) + (parseFloat(practica) * 0.6) + (parseFloat(trabajos) * 0.1);

                        matricula.notas.push({
                            modulo,
                            teorica,
                            practica,
                            trabajos,
                            notaFinal,
                            estado: notaFinal >= 60 ? 'Aprobado' : 'Reprobado'
                        });

                        // Actualizar riesgo del camper
                        if (notaFinal < 60) {
                            const camper = campers.find(c => c.identificacion === matricula.camperId);
                            if (camper) camper.riesgo = 'Alto';
                        }

                        guardarDatos(ARCHIVOS.matriculas, matriculas);
                        guardarDatos(ARCHIVOS.campers, campers);
                        console.log(`Nota registrada. Final: ${notaFinal.toFixed(2)}`);
                        menuTrainer();
                    });
                });
            });
        });
    });
}

function verMisCampers() {
    console.log('\n=== Mis Campers ===');
    rl.question('Tu ID de Trainer: ', (idTrainer) => {
        const misMatriculas = matriculas.filter(m => m.trainerId === idTrainer);
        misMatriculas.forEach(mat => {
            const camper = campers.find(c => c.identificacion === mat.camperId);
            if (camper) {
                console.log(`- ${camper.nombres} ${camper.apellidos} (${camper.estado})`);
            }
        });
        menuTrainer();
    });
}

// === MÓDULO CAMPER ===
function menuCamper() {
    console.log('\n=== CAMPER ===');
    console.log('1. Ver mi información');
    console.log('2. Ver mis notas');
    console.log('3. Volver');

    rl.question('Opción: ', (opcion) => {
        switch(opcion) {
            case '1':
                verInfoCamper();
                break;
            case '2':
                verNotasCamper();
                break;
            case '3':
                mostrarMenuPrincipal();
                break;
            default:
                menuCamper();
        }
    });
}

function verInfoCamper() {
    rl.question('Tu identificación: ', (id) => {
        const camper = campers.find(c => c.identificacion === id);
        if (camper) {
            console.log('\nTu información:');
            console.log(JSON.stringify(camper, null, 2));
        } else {
            console.log('No encontrado');
        }
        menuCamper();
    });
}

function verNotasCamper() {
    rl.question('Tu identificación: ', (id) => {
        const matricula = matriculas.find(m => m.camperId === id);
        if (matricula && matricula.notas.length > 0) {
            console.log('\nTus notas:');
            matricula.notas.forEach(nota => {
                console.log(`${nota.modulo}: ${nota.notaFinal.toFixed(2)} - ${nota.estado}`);
            });
        } else {
            console.log('No tienes notas registradas');
        }
        menuCamper();
    });
}

// === MÓDULO REPORTES ===
function menuReportes() {
    console.log('\n=== REPORTES ===');
    console.log('1. Campers Inscritos');
    console.log('2. Campers Aprobados');
    console.log('3. Trainers Activos');
    console.log('4. Campers con Bajo Rendimiento');
    console.log('5. Campers y Trainers por Ruta');
    console.log('6. Estadísticas por Módulo');
    console.log('7. Volver');

    rl.question('Opción: ', (opcion) => {
        switch(opcion) {
            case '1':
                reporteInscritos();
                break;
            case '2':
                reporteAprobados();
                break;
            case '3':
                reporteTrainers();
                break;
            case '4':
                reporteBajoRendimiento();
                break;
            case '5':
                reportePorRuta();
                break;
            case '6':
                reporteEstadisticas();
                break;
            case '7':
                mostrarMenuPrincipal();
                break;
            default:
                menuReportes();
        }
    });
}

function reporteInscritos() {
    console.log('\n=== Campers Inscritos ===');
    const inscritos = campers.filter(c => c.estado === 'Inscrito');
    inscritos.forEach(c => console.log(`${c.identificacion} - ${c.nombres} ${c.apellidos}`));
    console.log(`Total: ${inscritos.length}`);
    menuReportes();
}

function reporteAprobados() {
    console.log('\n=== Campers Aprobados ===');
    const aprobados = campers.filter(c => c.estado === 'Aprobado' || c.estado === 'Cursando');
    aprobados.forEach(c => console.log(`${c.identificacion} - ${c.nombres} ${c.apellidos} (${c.estado})`));
    console.log(`Total: ${aprobados.length}`);
    menuReportes();
}

function reporteTrainers() {
    console.log('\n=== Trainers Activos ===');
    trainers.forEach(t => console.log(`${t.id} - ${t.nombres} (${t.especialidad})`));
    console.log(`Total: ${trainers.length}`);
    menuReportes();
}

function reporteBajoRendimiento() {
    console.log('\n=== Campers con Bajo Rendimiento ===');
    const bajoRendimiento = campers.filter(c => c.riesgo === 'Alto');
    bajoRendimiento.forEach(c => console.log(`${c.identificacion} - ${c.nombres} ${c.apellidos}`));
    console.log(`Total: ${bajoRendimiento.length}`);
    menuReportes();
}

function reportePorRuta() {
    console.log('\n=== Campers y Trainers por Ruta ===');
    rutas.forEach(ruta => {
        console.log(`\nRuta: ${ruta.nombre}`);
        const matRuta = matriculas.filter(m => m.rutaId == ruta.id);
        matRuta.forEach(mat => {
            const camper = campers.find(c => c.identificacion === mat.camperId);
            const trainer = trainers.find(t => t.id === mat.trainerId);
            console.log(`  Camper: ${camper?.nombres || 'N/A'} - Trainer: ${trainer?.nombres || 'N/A'}`);
        });
    });
    menuReportes();
}

function reporteEstadisticas() {
    console.log('\n=== Estadísticas por Módulo ===');
    const stats = {};
    matriculas.forEach(mat => {
        mat.notas.forEach(nota => {
            if (!stats[nota.modulo]) {
                stats[nota.modulo] = { aprobados: 0, reprobados: 0 };
            }
            if (nota.estado === 'Aprobado') {
                stats[nota.modulo].aprobados++;
            } else {
                stats[nota.modulo].reprobados++;
            }
        });
    });

    Object.keys(stats).forEach(modulo => {
        console.log(`${modulo}: ${stats[modulo].aprobados} aprobados, ${stats[modulo].reprobados} reprobados`);
    });
    menuReportes();
}

// Iniciar el programa
mostrarMenuPrincipal();
