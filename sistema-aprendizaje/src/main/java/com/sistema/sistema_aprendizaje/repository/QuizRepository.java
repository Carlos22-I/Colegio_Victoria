package com.sistema.sistema_aprendizaje.repository;

import com.sistema.sistema_aprendizaje.model.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface QuizRepository extends JpaRepository<Quiz, Integer> {
    Optional<Quiz> findByTemaIdTema(Integer idTema);

    @Query("SELECT q FROM Quiz q WHERE q.tema.idTema = :idTema")
    Optional<Quiz> findQuizByTemaId(@Param("idTema") Integer idTema);
}