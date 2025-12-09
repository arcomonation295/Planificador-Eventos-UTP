using Microsoft.AspNetCore.Mvc;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class EventosController : ControllerBase
{
    private readonly EventPlannerDbContext _context;

    public EventosController(EventPlannerDbContext context)
    {
        _context = context;
    }

    // OBTENER TODOS LOS EVENTOS (GET)
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Evento>>> GetEventos()
    {
        return await _context.Eventos.ToListAsync();
    }

    // CREAR UN EVENTO (POST)
    [HttpPost]
    public async Task<ActionResult<Evento>> PostEvento(Evento evento)
    {
        // Asignamos un usuario por defecto si no viene ninguno
        if (evento.IdUsuario == 0) evento.IdUsuario = 1;

        _context.Eventos.Add(evento);
        await _context.SaveChangesAsync();
        return CreatedAtAction("GetEventos", new { id = evento.IdEvento }, evento);
    }

    // ELIMINAR UN EVENTO (DELETE)
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteEvento(int id)
    {
        var evento = await _context.Eventos.FindAsync(id);
        if (evento == null) return NotFound();

        _context.Eventos.Remove(evento);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}