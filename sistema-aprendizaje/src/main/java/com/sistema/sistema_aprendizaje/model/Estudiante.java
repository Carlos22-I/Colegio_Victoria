package com.sistema.sistema_aprendizaje.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "Estudiante")
@Getter
@Setter
@NoArgsConstructor
public class Estudiante {

    @Id
    @Column(name = "id_estudiante")
    private Long idEstudiante; // <-- Tipo Long igual que Usuario

    private int puntos;

    @Column(name = "tareas_completadas")
    private int tareasCompletadas;

    @Version
    private Integer version;

    @OneToOne
    @MapsId
    @JoinColumn(name = "id_estudiante")
    private Usuario usuario;

}
