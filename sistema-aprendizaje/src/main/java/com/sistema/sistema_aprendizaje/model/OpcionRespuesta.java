package com.sistema.sistema_aprendizaje.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "OpcionRespuesta")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class OpcionRespuesta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idOpcion;

    @Column(columnDefinition = "TEXT")
    private String texto;

    private Boolean esCorrecta; // Si esta opción es la correcta
    private String explicacion; // Por qué es correcta/incorrecta

    @ManyToOne
    @JoinColumn(name = "idPregunta")
    private Pregunta pregunta;
}