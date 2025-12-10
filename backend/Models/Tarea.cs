using System;
using System.Collections.Generic;

namespace backend.Models;

public partial class Tarea
{
    public int Id { get; set; }

    public int IdEvento { get; set; }

    public string? Texto { get; set; }

    public string? Encargado { get; set; }

    public bool? Completada { get; set; }

    public virtual Evento? IdEventoNavigation { get; set; }
}
