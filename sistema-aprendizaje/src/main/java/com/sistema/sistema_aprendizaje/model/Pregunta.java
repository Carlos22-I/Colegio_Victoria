package com.sistema.sistema_aprendizaje.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;

@Entity
@Table(name = "Pregunta")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Pregunta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idPregunta;

    @Column(columnDefinition = "TEXT")
    private String enunciado; // La pregunta en sí

    private String tipo; // "opcion_multiple", "verdadero_falso", "texto"
    private Integer puntaje; // Puntos por respuesta correcta

    @ManyToOne
    @JoinColumn(name = "idQuiz")
    private Quiz quiz;

    @OneToMany(mappedBy = "pregunta", cascade = CascadeType.ALL)
    private List<OpcionRespuesta> opciones;
}