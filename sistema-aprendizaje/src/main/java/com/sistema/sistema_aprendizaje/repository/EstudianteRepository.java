package com.sistema.sistema_aprendizaje.repository;

import com.sistema.sistema_aprendizaje.model.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface EstudianteRepository extends JpaRepository<Estudiante, Integer> {

    @Query("SELECT e FROM Estudiante e ORDER BY e.puntos DESC")
    List<Estudiante> findAllOrderByPuntosDesc();

    // Para encontrar estudiante por ID de usuario
    @Query("SELECT e FROM Estudiante e WHERE e.usuario.idUsuario = :idUsuario")
    Optional<Estudiante> findByUsuarioId(@Param("idUsuario") Integer idUsuario);
}