package com.sistema.sistema_aprendizaje.controller;

import com.sistema.sistema_aprendizaje.dto.LoginRequest;
import com.sistema.sistema_aprendizaje.dto.RegisterRequest;
import com.sistema.sistema_aprendizaje.model.*;
import com.sistema.sistema_aprendizaje.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private EstudianteRepository estudianteRepository;

    @Autowired
    private DocenteRepository docenteRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        Optional<Usuario> usuario = usuarioRepository.findByNombreUsuarioAndDni(
                request.getUsername(),
                request.getDni());

        if (usuario.isPresent()) {
            Map<String, Object> response = new HashMap<>();
            Usuario u = usuario.get();

            response.put("id", u.getIdUsuario());
            response.put("nombres", u.getNombres());
            response.put("apellidos", u.getApellidos());
            response.put("nombreUsuario", u.getNombreUsuario());
            response.put("rol", u.getRol());
            response.put("dni", u.getDni());
            response.put("edad", u.getEdad());

            return ResponseEntity.ok(response);
        }

        return ResponseEntity.status(401).body("Credenciales incorrectas");
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {

        if (usuarioRepository.existsByNombreUsuario(request.getNombreUsuario())) {
            return ResponseEntity.badRequest().body("El nombre de usuario ya existe");
        }

        if (usuarioRepository.existsByDni(request.getDni())) {
            return ResponseEntity.badRequest().body("El DNI ya está registrado");
        }

        if ("docente".equals(request.getRol())) {
            if (request.getClaveDocente() == null || request.getClaveDocente().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("La clave docente es requerida");
            }

            if (!request.getClaveDocente().matches("^[A-Z][0-9][a-d]{2}$")) {
                return ResponseEntity.badRequest().body("Formato de clave docente inválido");
            }
        }

        Usuario usuario = new Usuario();
        usuario.setNombres(request.getNombres());
        usuario.setApellidos(request.getApellidos());
        usuario.setNombreUsuario(request.getNombreUsuario());
        usuario.setEdad(request.getEdad());
        usuario.setDni(request.getDni());
        usuario.setRol(request.getRol());
        usuario.setPassword(request.getPassword());

        Usuario usuarioGuardado = usuarioRepository.save(usuario);

        if ("docente".equals(request.getRol())) {

            Docente docente = new Docente();
            docente.setIdUsuario(usuarioGuardado.getIdUsuario());
            docente.setClaveDocente(request.getClaveDocente());

            docenteRepository.save(docente);

        } else {

            Estudiante estudiante = new Estudiante();
            estudiante.setIdEstudiante(usuarioGuardado.getIdUsuario());
            estudiante.setUsuario(usuarioGuardado);

            estudianteRepository.save(estudiante);
        }

        return ResponseEntity.ok("Usuario registrado exitosamente");
    }
}
