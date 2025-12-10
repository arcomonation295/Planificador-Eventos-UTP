using System;
using System.Collections.Generic;

namespace backend.Models;

public partial class Invitado
{
    public int Id { get; set; }

    public int IdEvento { get; set; }

    public string? Nombre { get; set; }

    public string? Estado { get; set; }

    public string? Email { get; set; }

    public virtual Evento? IdEventoNavigation { get; set; }
}
