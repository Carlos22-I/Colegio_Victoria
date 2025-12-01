package com.sistema.sistema_aprendizaje.dto;

import lombok.Data;

@Data
public class TemaConProgresoDTO {
    private Integer idTema;
    private String titulo;
    private String descripcion;
    private String icono;
    private Boolean completado;
    private Integer progresoQuiz; // 0-100%
    private Boolean disponible; // Si está disponible para el estudiante
}