package com.sistema.sistema_aprendizaje.controller;

import com.sistema.sistema_aprendizaje.model.*;
import com.sistema.sistema_aprendizaje.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/quiz")
@CrossOrigin(origins = "*")
public class QuizController {

    @Autowired
    private QuizRepository quizRepository;

    @Autowired
    private PreguntaRepository preguntaRepository;

    @Autowired
    private IntentoQuizRepository intentoQuizRepository;

    @Autowired
    private EstudianteRepository estudianteRepository;

    // Obtener quiz completo por tema
    @GetMapping("/tema/{idTema}")
    public ResponseEntity<Quiz> getQuizByTema(@PathVariable Integer idTema) {
        Optional<Quiz> quiz = quizRepository.findByTemaIdTema(idTema);
        return quiz.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    // Obtener preguntas de un quiz
    @GetMapping("/{idQuiz}/preguntas")
    public List<Pregunta> getPreguntasByQuiz(@PathVariable Integer idQuiz) {
        return preguntaRepository.findByQuizIdQuiz(idQuiz);
    }

    // Enviar resultados del quiz
    @PostMapping("/{idQuiz}/enviar")
    public ResponseEntity<?> enviarQuiz(
            @PathVariable Integer idQuiz,
            @RequestBody ResultadoQuizRequest request) {

        Optional<Quiz> quizOpt = quizRepository.findById(idQuiz);
        Optional<Estudiante> estudianteOpt = estudianteRepository.findById(request.getIdEstudiante());

        if (quizOpt.isPresent() && estudianteOpt.isPresent()) {
            IntentoQuiz intento = new IntentoQuiz();
            intento.setQuiz(quizOpt.get());
            intento.setEstudiante(estudianteOpt.get());
            intento.setPuntajeObtenido(request.getPuntaje());
            intento.setTiempoUtilizado(request.getTiempoUtilizado());
            intento.setFechaIntento(LocalDateTime.now());

            // Actualizar puntos del estudiante
            Estudiante estudiante = estudianteOpt.get();
            estudiante.setPuntos(estudiante.getPuntos() + request.getPuntaje());
            estudianteRepository.save(estudiante);

            IntentoQuiz saved = intentoQuizRepository.save(intento);
            return ResponseEntity.ok(saved);
        }

        return ResponseEntity.badRequest().body("Quiz o estudiante no encontrado");
    }

    // DTO para recibir resultados
    public static class ResultadoQuizRequest {
        private Integer idEstudiante;
        private Integer puntaje;
        private Integer tiempoUtilizado;

        // getters y setters
        public Integer getIdEstudiante() {
            return idEstudiante;
        }

        public void setIdEstudiante(Integer idEstudiante) {
            this.idEstudiante = idEstudiante;
        }

        public Integer getPuntaje() {
            return puntaje;
        }

        public void setPuntaje(Integer puntaje) {
            this.puntaje = puntaje;
        }

        public Integer getTiempoUtilizado() {
            return tiempoUtilizado;
        }

        public void setTiempoUtilizado(Integer tiempoUtilizado) {
            this.tiempoUtilizado = tiempoUtilizado;
        }
    }
}