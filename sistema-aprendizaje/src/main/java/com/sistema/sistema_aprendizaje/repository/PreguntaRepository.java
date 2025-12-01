package com.sistema.sistema_aprendizaje.repository;

import com.sistema.sistema_aprendizaje.model.Pregunta;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface PreguntaRepository extends JpaRepository<Pregunta, Integer> {
    List<Pregunta> findByQuizIdQuiz(Integer idQuiz);

    @Query("SELECT p FROM Pregunta p WHERE p.quiz.idQuiz = :idQuiz ORDER BY p.idPregunta")
    List<Pregunta> findPreguntasByQuizId(@Param("idQuiz") Integer idQuiz);
}