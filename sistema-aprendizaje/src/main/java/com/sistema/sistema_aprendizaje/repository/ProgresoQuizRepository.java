package com.sistema.sistema_aprendizaje.repository;

import com.sistema.sistema_aprendizaje.model.ProgresoQuiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProgresoQuizRepository extends JpaRepository<ProgresoQuiz, Integer> {

    Optional<ProgresoQuiz> findByEstudianteIdEstudianteAndTemaIdTema(Integer idEstudiante, Integer idTema);

    @Query("SELECT p FROM ProgresoQuiz p WHERE p.estudiante.idEstudiante = :idEstudiante")
    List<ProgresoQuiz> findByEstudianteId(@Param("idEstudiante") Integer idEstudiante);

    // Para obtener el progreso promedio de un tema
    @Query("SELECT AVG(p.progreso) FROM ProgresoQuiz p WHERE p.tema.idTema = :idTema")
    Double findProgresoPromedioByTemaId(@Param("idTema") Integer idTema);
}