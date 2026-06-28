using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace LibreriaApi.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Books",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Author = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Category = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Price = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    Stock = table.Column<int>(type: "int", nullable: false),
                    ImageUrl = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Books", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Sales",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    InvoiceNumber = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Date = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CustomerName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CustomerEmail = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Subtotal = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    Tax = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    Total = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Sales", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "SaleDetails",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SaleId = table.Column<int>(type: "int", nullable: false),
                    BookId = table.Column<int>(type: "int", nullable: false),
                    Quantity = table.Column<int>(type: "int", nullable: false),
                    UnitPrice = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    Subtotal = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SaleDetails", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SaleDetails_Books_BookId",
                        column: x => x.BookId,
                        principalTable: "Books",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_SaleDetails_Sales_SaleId",
                        column: x => x.SaleId,
                        principalTable: "Sales",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Books",
                columns: new[] { "Id", "Author", "Category", "Description", "ImageUrl", "Price", "Stock", "Title" },
                values: new object[,]
                {
                    { 1, "Gabriel García Márquez", "Realismo Mágico", "Una de las obras más importantes de la literatura hispana.", "https://picsum.photos/200/300?random=1", 25.50m, 10, "Cien años de soledad" },
                    { 2, "Miguel de Cervantes", "Clásico", "La obra cumbre de la lengua castellana.", "https://picsum.photos/200/300?random=2", 30.00m, 5, "Don Quijote de la Mancha" },
                    { 3, "Antoine de Saint-Exupéry", "Infantil", "Un libro para niños que los adultos también deberían leer.", "https://picsum.photos/200/300?random=3", 15.00m, 20, "El Principito" },
                    { 4, "George Orwell", "Distopía", "Una visión aterradora del futuro.", "https://picsum.photos/200/300?random=4", 18.00m, 15, "1984" },
                    { 5, "Gabriel García Márquez", "Realismo Mágico", "Una historia sobre el honor y el destino.", "https://picsum.photos/200/300?random=5", 12.00m, 8, "Crónica de una muerte anunciada" },
                    { 6, "Gabriel García Márquez", "Romance", "Una historia de amor que perdura décadas.", "https://picsum.photos/200/300?random=6", 22.00m, 12, "El amor en los tiempos del cólera" },
                    { 7, "Julio Cortázar", "Contemporánea", "Una novela que se puede leer de varias formas.", "https://picsum.photos/200/300?random=7", 20.00m, 7, "Rayuela" },
                    { 8, "Mario Vargas Llosa", "Novela", "Una crítica a la disciplina militar.", "https://picsum.photos/200/300?random=8", 19.50m, 9, "La ciudad y los perros" },
                    { 9, "Juan Rulfo", "Realismo Mágico", "Una obra maestra de la literatura mexicana.", "https://picsum.photos/200/300?random=9", 14.00m, 11, "Pedro Páramo" },
                    { 10, "Jorge Luis Borges", "Cuento", "Una colección de relatos laberínticos.", "https://picsum.photos/200/300?random=10", 17.00m, 13, "Ficciones" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_SaleDetails_BookId",
                table: "SaleDetails",
                column: "BookId");

            migrationBuilder.CreateIndex(
                name: "IX_SaleDetails_SaleId",
                table: "SaleDetails",
                column: "SaleId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "SaleDetails");

            migrationBuilder.DropTable(
                name: "Books");

            migrationBuilder.DropTable(
                name: "Sales");
        }
    }
}
