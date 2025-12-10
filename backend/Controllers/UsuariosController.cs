using Microsoft.AspNetCore.Mvc;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class UsuariosController : ControllerBase
{
    private readonly EventPlannerDbContext _context;

    public UsuariosController(EventPlannerDbContext context)
    {
        _context = context;
    }

    // Endpoint para Login (POST api/usuarios/login)
    [HttpPost("login")]
    public async Task<ActionResult<Usuario>> Login(LoginRequest request)
    {
        // Buscamos si existe alguien con ese email y contraseña
        var usuario = await _context.Usuarios
            .FirstOrDefaultAsync(u => u.Email == request.Email && u.Password == request.Password);

        if (usuario == null)
        {
            return Unauthorized("Correo o contraseña incorrectos");
        }

        return Ok(usuario); // Retornamos los datos del usuario si lo encontramos
    }
    // REGISTRO (POST api/usuarios/registro)
    [HttpPost("registro")]
    public async Task<ActionResult<Usuario>> Registro(Usuario usuario)
    {
        // 1. Validar que el correo no exista
        var existe = await _context.Usuarios.AnyAsync(u => u.Email == usuario.Email);
        if (existe) return BadRequest("El correo ya está registrado.");

        // 2. Asignar fecha y rol por defecto
        usuario.FechaRegistro = DateOnly.FromDateTime(DateTime.Now);
        if (string.IsNullOrEmpty(usuario.Rol)) usuario.Rol = "Anfitrion";

        // 3. Guardar
        _context.Usuarios.Add(usuario);
        await _context.SaveChangesAsync();

        return Ok(usuario);
    }
}

// Clase auxiliar para recibir los datos del login
public class LoginRequest
{
    public string Email { get; set; } = "";
    public string Password { get; set; } = "";
}