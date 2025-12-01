package com.sistema.sistema_aprendizaje.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "IntentoQuiz")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class IntentoQuiz {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idIntento;

    private Integer puntajeObtenido;
    private LocalDateTime fechaIntento;
    private Integer tiempoUtilizado; // En segundos

    @ManyToOne
    @JoinColumn(name = "idEstudiante")
    private Estudiante estudiante;

    @ManyToOne
    @JoinColumn(name = "idQuiz")
    private Quiz quiz;
}