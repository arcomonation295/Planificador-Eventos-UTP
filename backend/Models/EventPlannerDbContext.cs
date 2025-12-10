using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace backend.Models;

public partial class EventPlannerDbContext : DbContext
{
    public EventPlannerDbContext()
    {
    }

    public EventPlannerDbContext(DbContextOptions<EventPlannerDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Evento> Eventos { get; set; }

    public virtual DbSet<Gasto> Gastos { get; set; }

    public virtual DbSet<Invitado> Invitados { get; set; }

    public virtual DbSet<Multimedia> Multimedia { get; set; }

    public virtual DbSet<Tarea> Tareas { get; set; }

    public virtual DbSet<Usuario> Usuarios { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Server=localhost;Database=EventPlannerDB;Trusted_Connection=True;TrustServerCertificate=True;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Evento>(entity =>
        {
            entity.HasKey(e => e.IdEvento).HasName("PK__eventos__AF150CA5736D0A20");

            entity.ToTable("eventos");

            entity.Property(e => e.IdEvento).HasColumnName("id_evento");
            entity.Property(e => e.Descripcion)
                .HasColumnType("text")
                .HasColumnName("descripcion");
            entity.Property(e => e.Fecha).HasColumnName("fecha");
            entity.Property(e => e.IdUsuario).HasColumnName("id_usuario");
            entity.Property(e => e.Lugar)
                .HasMaxLength(150)
                .IsUnicode(false)
                .HasColumnName("lugar");
            entity.Property(e => e.PermitirAlbum)
                .HasDefaultValue(false)
                .HasColumnName("permitir_album");
            entity.Property(e => e.Titulo)
                .HasMaxLength(150)
                .IsUnicode(false)
                .HasColumnName("titulo");

            entity.HasOne(d => d.IdUsuarioNavigation).WithMany(p => p.Eventos)
                .HasForeignKey(d => d.IdUsuario)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__eventos__id_usua__3C69FB99");
        });

        modelBuilder.Entity<Gasto>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__gastos__3213E83F01089328");

            entity.ToTable("gastos");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Descripcion)
                .HasMaxLength(200)
                .IsUnicode(false)
                .HasColumnName("descripcion");
            entity.Property(e => e.IdEvento).HasColumnName("id_evento");
            entity.Property(e => e.Monto)
                .HasColumnType("decimal(10, 2)")
                .HasColumnName("monto");
            entity.Property(e => e.Pagador)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("pagador");

            entity.HasOne(d => d.IdEventoNavigation).WithMany(p => p.Gastos)
                .HasForeignKey(d => d.IdEvento)
                .HasConstraintName("FK__gastos__id_event__45F365D3");
        });

        modelBuilder.Entity<Invitado>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__invitado__3213E83F8190FE6B");

            entity.ToTable("invitados");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Email)
                .HasMaxLength(150)
                .IsUnicode(false)
                .HasColumnName("email");
            entity.Property(e => e.Estado)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("estado");
            entity.Property(e => e.IdEvento).HasColumnName("id_evento");
            entity.Property(e => e.Nombre)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("nombre");

            entity.HasOne(d => d.IdEventoNavigation).WithMany(p => p.Invitados)
                .HasForeignKey(d => d.IdEvento)
                .HasConstraintName("FK__invitados__id_ev__3F466844");
        });

        modelBuilder.Entity<Multimedia>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__multimed__3213E83F75694138");

            entity.ToTable("multimedia");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.FechaSubida)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("fecha_subida");
            entity.Property(e => e.IdEvento).HasColumnName("id_evento");
            entity.Property(e => e.UrlImagen)
                .IsUnicode(false)
                .HasColumnName("url_imagen");

            entity.HasOne(d => d.IdEventoNavigation).WithMany(p => p.Multimedia)
                .HasForeignKey(d => d.IdEvento)
                .HasConstraintName("FK__multimedi__id_ev__4AB81AF0");
        });

        modelBuilder.Entity<Tarea>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__tareas__3213E83F123437EC");

            entity.ToTable("tareas");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Completada)
                .HasDefaultValue(false)
                .HasColumnName("completada");
            entity.Property(e => e.Encargado)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("encargado");
            entity.Property(e => e.IdEvento).HasColumnName("id_evento");
            entity.Property(e => e.Texto)
                .HasMaxLength(200)
                .IsUnicode(false)
                .HasColumnName("texto");

            entity.HasOne(d => d.IdEventoNavigation).WithMany(p => p.Tareas)
                .HasForeignKey(d => d.IdEvento)
                .HasConstraintName("FK__tareas__id_event__4316F928");
        });

        modelBuilder.Entity<Usuario>(entity =>
        {
            entity.HasKey(e => e.IdUsuario).HasName("PK__usuarios__4E3E04AD84F07419");

            entity.ToTable("usuarios");

            entity.HasIndex(e => e.Email, "UQ__usuarios__AB6E6164723BA206").IsUnique();

            entity.Property(e => e.IdUsuario).HasColumnName("id_usuario");
            entity.Property(e => e.Email)
                .HasMaxLength(150)
                .IsUnicode(false)
                .HasColumnName("email");
            entity.Property(e => e.FechaRegistro)
                .HasDefaultValueSql("(getdate())")
                .HasColumnName("fecha_registro");
            entity.Property(e => e.Nombre)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("nombre");
            entity.Property(e => e.Password)
                .HasMaxLength(255)
                .IsUnicode(false)
                .HasColumnName("password");
            entity.Property(e => e.Rol)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasColumnName("rol");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
