package com.sistema.sistema_aprendizaje.repository;

import com.sistema.sistema_aprendizaje.model.ContenidoTema;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ContenidoTemaRepository extends JpaRepository<ContenidoTema, Integer> {
    Optional<ContenidoTema> findByTemaIdTema(Integer idTema);
}