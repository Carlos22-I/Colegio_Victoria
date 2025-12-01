package com.sistema.sistema_aprendizaje.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "Usuario")
@Inheritance(strategy = InheritanceType.JOINED)
@Getter
@Setter
@NoArgsConstructor
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_usuario")
    private Long idUsuario; // <-- CAMBIADO A LONG para coincidir con Estudiante

    private String nombres;
    private String apellidos;

    @Column(name = "nombre_usuario")
    private String nombreUsuario;

    private Integer edad;
    private String dni;
    private String rol;
    private String password;

    @Version
    private Integer version;

    @OneToOne(mappedBy = "usuario")
    private Estudiante estudiante;

}
