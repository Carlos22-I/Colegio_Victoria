package com.sistema.sistema_aprendizaje.controller;

import com.sistema.sistema_aprendizaje.model.Estudiante;
import com.sistema.sistema_aprendizaje.repository.EstudianteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/estudiantes")
@CrossOrigin(origins = "*")
public class EstudianteController {

    @Autowired
    private EstudianteRepository estudianteRepository;

    @GetMapping("/top")
    public List<Estudiante> getTopEstudiantes() {
        return estudianteRepository.findAllOrderByPuntosDesc();
    }

    @GetMapping("/{id}")
    public Estudiante getEstudianteById(@PathVariable Integer id) {
        return estudianteRepository.findById(id).orElse(null);
    }
}