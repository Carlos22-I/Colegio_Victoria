package com.sistema.sistema_aprendizaje.controller;

import com.sistema.sistema_aprendizaje.model.Tema;
import com.sistema.sistema_aprendizaje.repository.TemaRepository;
import org.springframework.beans.factory.annotation.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/temas")
@CrossOrigin(origins = "*")
public class TemaController {

    @Autowired
    private TemaRepository temaRepository;

    @GetMapping
    public List<Tema> getAllTemas() {
        return temaRepository.findAll();
    }

    @PostMapping
    public Tema createTema(@RequestBody Tema tema) {
        return temaRepository.save(tema);
    }
}