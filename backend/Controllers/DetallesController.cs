using Microsoft.AspNetCore.Mvc;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[Route("api/[controller]")] // Esto crea la ruta "api/Detalles"
[ApiController]
public class DetallesController : ControllerBase
{
    private readonly EventPlannerDbContext _context;

    public DetallesController(EventPlannerDbContext context)
    {
        _context = context;
    }

    // === INVITADOS ===
    [HttpGet("invitados/{idEvento}")]
    public async Task<ActionResult<IEnumerable<Invitado>>> GetInvitados(int idEvento)
    {
        return await _context.Invitados.Where(x => x.IdEvento == idEvento).ToListAsync();
    }

    [HttpPost("invitados")]
    public async Task<ActionResult<Invitado>> PostInvitado(Invitado invitado)
    {
        _context.Invitados.Add(invitado);
        await _context.SaveChangesAsync();
        return Ok(invitado);
    }

    [HttpDelete("invitados/{id}")]
    public async Task<IActionResult> DeleteInvitado(int id)
    {
        var item = await _context.Invitados.FindAsync(id);
        if (item == null) return NotFound();
        _context.Invitados.Remove(item);
        await _context.SaveChangesAsync();
        return Ok();
    }

    // === TAREAS ===
    [HttpGet("tareas/{idEvento}")]
    public async Task<ActionResult<IEnumerable<Tarea>>> GetTareas(int idEvento)
    {
        return await _context.Tareas.Where(x => x.IdEvento == idEvento).ToListAsync();
    }

    [HttpPost("tareas")]
    public async Task<ActionResult<Tarea>> PostTarea(Tarea tarea)
    {
        _context.Tareas.Add(tarea);
        await _context.SaveChangesAsync();
        return Ok(tarea);
    }

    [HttpPut("tareas/{id}")]
    public async Task<IActionResult> PutTarea(int id, Tarea tarea)
    {
        if (id != tarea.Id) return BadRequest();
        _context.Entry(tarea).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return Ok();
    }

    // === GASTOS ===
    [HttpGet("gastos/{idEvento}")]
    public async Task<ActionResult<IEnumerable<Gasto>>> GetGastos(int idEvento)
    {
        return await _context.Gastos.Where(x => x.IdEvento == idEvento).ToListAsync();
    }

    [HttpPost("gastos")]
    public async Task<ActionResult<Gasto>> PostGasto(Gasto gasto)
    {
        _context.Gastos.Add(gasto);
        await _context.SaveChangesAsync();
        return Ok(gasto);
    }
    // === MULTIMEDIA (FOTOS) ===
    [HttpGet("multimedia/{idEvento}")]
    public async Task<ActionResult<IEnumerable<Multimedia>>> GetMultimedia(int idEvento)
    {
        return await _context.Multimedia.Where(x => x.IdEvento == idEvento).ToListAsync();
    }

    [HttpPost("multimedia")]
    public async Task<ActionResult<Multimedia>> PostMultimedia(Multimedia media)
    {
        media.FechaSubida = DateTime.Now;
        _context.Multimedia.Add(media);
        await _context.SaveChangesAsync();
        return Ok(media);
    }
}