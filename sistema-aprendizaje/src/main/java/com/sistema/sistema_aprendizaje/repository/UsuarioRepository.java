package com.sistema.sistema_aprendizaje.repository;

import com.sistema.sistema_aprendizaje.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Integer> {

    Optional<Usuario> findByNombreUsuario(String nombreUsuario);

    @Query("SELECT u FROM Usuario u WHERE u.nombreUsuario = :usuario AND u.dni = :dni")
    Optional<Usuario> findByNombreUsuarioAndDni(@Param("usuario") String usuario, @Param("dni") String dni);

    boolean existsByNombreUsuario(String nombreUsuario);

    boolean existsByDni(String dni);

    // Para buscar por rol
    List<Usuario> findByRol(String rol);
}