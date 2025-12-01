package com.sistema.sistema_aprendizaje.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "Tema")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Tema {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idTema;

    private String titulo;
    private String descripcion; // Subtítulo que ves en el frontend
    private Boolean completado = false;
    private Integer orden; // Para ordenar los temas
    private String icono; // Emoji o nombre de icono: "📚", "❓", etc.

    @ManyToOne
    @JoinColumn(name = "idDocente")
    private Docente docente;

    @OneToOne(mappedBy = "tema", cascade = CascadeType.ALL)
    private ContenidoTema contenido;
}