package com.sistema.sistema_aprendizaje.repository;

import com.sistema.sistema_aprendizaje.model.IntentoQuiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface IntentoQuizRepository extends JpaRepository<IntentoQuiz, Integer> {
    List<IntentoQuiz> findByEstudianteIdEstudianteOrderByFechaIntentoDesc(Integer idEstudiante);

    @Query("SELECT i FROM IntentoQuiz i WHERE i.estudiante.idEstudiante = :idEstudiante AND i.quiz.idQuiz = :idQuiz")
    List<IntentoQuiz> findIntentosByEstudianteAndQuiz(@Param("idEstudiante") Integer idEstudiante,
            @Param("idQuiz") Integer idQuiz);
}