using System;
using System.Collections.Generic;

namespace backend.Models
{
    public partial class Multimedia
    {
        public int Id { get; set; }
        public int IdEvento { get; set; }
        public string? UrlImagen { get; set; }
        public DateTime? FechaSubida { get; set; }

        public virtual Evento? IdEventoNavigation { get; set; }
    }
}