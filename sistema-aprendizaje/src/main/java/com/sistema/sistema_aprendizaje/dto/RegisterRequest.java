package com.sistema.sistema_aprendizaje.dto;

import lombok.Data;

@Data
public class RegisterRequest {

    private String nombres;
    private String apellidos;
    private String nombreUsuario;
    private Integer edad;
    private String dni;
    private String rol; // estudiante | docente
    private String password;

    private String claveDocente; // solo para docentes
}
