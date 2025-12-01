package com.sistema.sistema_aprendizaje.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String username;
    private String dni;
}