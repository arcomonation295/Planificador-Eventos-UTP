using System;
using System.Collections.Generic;

namespace backend.Models;

public partial class Gasto
{
    public int Id { get; set; }

    public int IdEvento { get; set; }

    public string? Descripcion { get; set; }

    public decimal? Monto { get; set; }

    public string? Pagador { get; set; }

    public virtual Evento? IdEventoNavigation { get; set; }
}
