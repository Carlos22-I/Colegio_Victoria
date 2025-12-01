package com.sistema.sistema_aprendizaje.controller;

import com.sistema.sistema_aprendizaje.model.ContenidoTema;
import com.sistema.sistema_aprendizaje.repository.ContenidoTemaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/contenido")
@CrossOrigin(origins = "*")
public class ContenidoController {

    @Autowired
    private ContenidoTemaRepository contenidoTemaRepository;

    @GetMapping("/tema/{idTema}")
    public ResponseEntity<ContenidoTema> getContenidoByTema(@PathVariable Integer idTema) {
        Optional<ContenidoTema> contenido = contenidoTemaRepository.findByTemaIdTema(idTema);
        return contenido.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
}