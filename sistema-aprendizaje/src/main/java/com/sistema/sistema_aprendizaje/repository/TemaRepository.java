package com.sistema.sistema_aprendizaje.repository;

import com.sistema.sistema_aprendizaje.model.Tema;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TemaRepository extends JpaRepository<Tema, Integer> {

    // Para obtener temas ordenados
    List<Tema> findAllByOrderByOrdenAsc();

    // Para obtener temas por docente
    List<Tema> findByDocenteIdUsuario(Integer idDocente);

    // Para buscar temas por título
    List<Tema> findByTituloContainingIgnoreCase(String titulo);
}