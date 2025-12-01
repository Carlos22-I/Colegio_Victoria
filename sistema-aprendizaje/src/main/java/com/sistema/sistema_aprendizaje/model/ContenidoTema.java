package com.sistema.sistema_aprendizaje.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "ContenidoTema")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ContenidoTema {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idContenido;

    @Column(columnDefinition = "TEXT")
    private String explicacion; // Contenido teórico detallado

    private String ejemplos; // Ejemplos del tema
    private String formulas; // Fórmulas importantes
    private String videoUrl; // URL de video explicativo (opcional)

    @OneToOne
    @JoinColumn(name = "idTema")
    private Tema tema;
}