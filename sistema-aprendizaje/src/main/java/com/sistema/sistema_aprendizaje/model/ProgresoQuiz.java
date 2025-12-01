package com.sistema.sistema_aprendizaje.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "ProgresoQuiz")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProgresoQuiz {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idProgreso;

    private Integer progreso; // Porcentaje 0-100

    @ManyToOne
    @JoinColumn(name = "idEstudiante")
    private Estudiante estudiante;

    @ManyToOne
    @JoinColumn(name = "idTema")
    private Tema tema;
}