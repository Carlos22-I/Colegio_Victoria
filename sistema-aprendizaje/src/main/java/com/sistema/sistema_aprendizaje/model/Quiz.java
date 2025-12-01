package com.sistema.sistema_aprendizaje.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;

@Entity
@Table(name = "Quiz")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Quiz {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idQuiz;

    private String titulo;
    private String descripcion;
    private Integer tiempoLimite; // En minutos
    private Integer puntajeMaximo;

    @OneToOne
    @JoinColumn(name = "idTema")
    private Tema tema;

    @OneToMany(mappedBy = "quiz", cascade = CascadeType.ALL)
    private List<Pregunta> preguntas;
}