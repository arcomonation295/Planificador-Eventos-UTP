using System;
using System.Collections.Generic;

namespace backend.Models;

public partial class Evento
{
    public int IdEvento { get; set; }

    public string Titulo { get; set; } = null!;

    public string? Descripcion { get; set; }

    public DateOnly Fecha { get; set; }

    public string? Lugar { get; set; }

    public int IdUsuario { get; set; }

    // Fíjate en el signo de interrogación después de Usuario
    public virtual Usuario? IdUsuarioNavigation { get; set; }
}
