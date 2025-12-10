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

    public bool? PermitirAlbum { get; set; }

    public virtual ICollection<Gasto> Gastos { get; set; } = new List<Gasto>();

    public virtual Usuario? IdUsuarioNavigation { get; set; }

    public virtual ICollection<Invitado> Invitados { get; set; } = new List<Invitado>();

    public virtual ICollection<Multimedia> Multimedia { get; set; } = new List<Multimedia>();

    public virtual ICollection<Tarea> Tareas { get; set; } = new List<Tarea>();
}
