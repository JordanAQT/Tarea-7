using Microsoft.EntityFrameworkCore;
using LibreriaApi.Models;

namespace LibreriaApi.Data;

public class BookstoreContext : DbContext
{
    public BookstoreContext(DbContextOptions<BookstoreContext> options) : base(options) { }

    public DbSet<Book> Books => Set<Book>();
    public DbSet<Sale> Sales => Set<Sale>();
    public DbSet<SaleDetail> SaleDetails => Set<SaleDetail>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Book>(entity => {
            entity.Property(e => e.Price).HasPrecision(18, 2);
        });

        modelBuilder.Entity<Sale>(entity => {
            entity.Property(e => e.Subtotal).HasPrecision(18, 2);
            entity.Property(e => e.Tax).HasPrecision(18, 2);
            entity.Property(e => e.Total).HasPrecision(18, 2);
        });

        modelBuilder.Entity<SaleDetail>(entity => {
            entity.Property(e => e.UnitPrice).HasPrecision(18, 2);
            entity.Property(e => e.Subtotal).HasPrecision(18, 2);
        });

        modelBuilder.Entity<Book>().HasData(
            new Book { Id = 1, Title = "Cien años de soledad", Author = "Gabriel García Márquez", Category = "Realismo Mágico", Price = 25.50m, Stock = 10, ImageUrl = "https://picsum.photos/200/300?random=1", Description = "Una de las obras más importantes de la literatura hispana." },
            new Book { Id = 2, Title = "Don Quijote de la Mancha", Author = "Miguel de Cervantes", Category = "Clásico", Price = 30.00m, Stock = 5, ImageUrl = "https://picsum.photos/200/300?random=2", Description = "La obra cumbre de la lengua castellana." },
            new Book { Id = 3, Title = "El Principito", Author = "Antoine de Saint-Exupéry", Category = "Infantil", Price = 15.00m, Stock = 20, ImageUrl = "https://picsum.photos/200/300?random=3", Description = "Un libro para niños que los adultos también deberían leer." },
            new Book { Id = 4, Title = "1984", Author = "George Orwell", Category = "Distopía", Price = 18.00m, Stock = 15, ImageUrl = "https://picsum.photos/200/300?random=4", Description = "Una visión aterradora del futuro." },
            new Book { Id = 5, Title = "Crónica de una muerte anunciada", Author = "Gabriel García Márquez", Category = "Realismo Mágico", Price = 12.00m, Stock = 8, ImageUrl = "https://picsum.photos/200/300?random=5", Description = "Una historia sobre el honor y el destino." },
            new Book { Id = 6, Title = "El amor en los tiempos del cólera", Author = "Gabriel García Márquez", Category = "Romance", Price = 22.00m, Stock = 12, ImageUrl = "https://picsum.photos/200/300?random=6", Description = "Una historia de amor que perdura décadas." },
            new Book { Id = 7, Title = "Rayuela", Author = "Julio Cortázar", Category = "Contemporánea", Price = 20.00m, Stock = 7, ImageUrl = "https://picsum.photos/200/300?random=7", Description = "Una novela que se puede leer de varias formas." },
            new Book { Id = 8, Title = "La ciudad y los perros", Author = "Mario Vargas Llosa", Category = "Novela", Price = 19.50m, Stock = 9, ImageUrl = "https://picsum.photos/200/300?random=8", Description = "Una crítica a la disciplina militar." },
            new Book { Id = 9, Title = "Pedro Páramo", Author = "Juan Rulfo", Category = "Realismo Mágico", Price = 14.00m, Stock = 11, ImageUrl = "https://picsum.photos/200/300?random=9", Description = "Una obra maestra de la literatura mexicana." },
            new Book { Id = 10, Title = "Ficciones", Author = "Jorge Luis Borges", Category = "Cuento", Price = 17.00m, Stock = 13, ImageUrl = "https://picsum.photos/200/300?random=10", Description = "Una colección de relatos laberínticos." }
        );
    }
}
