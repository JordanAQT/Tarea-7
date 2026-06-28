using LibreriaApi.Data;
using LibreriaApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace LibreriaApi.Controllers;

[Route("api/[controller]")]
[ApiController]
public class SalesController : ControllerBase
{
    private readonly BookstoreContext _context;

    public SalesController(BookstoreContext context)
    {
        _context = context;
    }

    // GET: api/sales
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Sale>>> GetSales()
    {
        return await _context.Sales
            .Include(s => s.SaleDetails)
            .ThenInclude(sd => sd.Book)
            .ToListAsync();
    }

    // GET: api/sales/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Sale>> GetSale(int id)
    {
        var sale = await _context.Sales
            .Include(s => s.SaleDetails)
            .ThenInclude(sd => sd.Book)
            .FirstOrDefaultAsync(s => s.Id == id);

        if (sale == null)
        {
            return NotFound();
        }

        return sale;
    }

    // POST: api/sales
    [HttpPost]
    public async Task<ActionResult<Sale>> CreateSale(Sale sale)
    {
        // 1. Basic Validations
        if (sale == null || !sale.SaleDetails.Any())
        {
            return BadRequest("Venta no válida.");
        }

        // 2. Generate Invoice Number
        var lastSaleId = await _context.Sales.OrderByDescending(s => s.Id).Select(s => s.Id).FirstOrDefaultAsync();
        sale.InvoiceNumber = $"FAC-{(lastSaleId + 1):D6}";
        sale.Date = DateTime.Now;

        // 3. Update stock and validate availability
        foreach (var detail in sale.SaleDetails)
        {
            var book = await _context.Books.FindAsync(detail.BookId);
            if (book == null)
            {
                return BadRequest($"Libro con ID {detail.BookId} no encontrado.");
            }

            if (book.Stock < detail.Quantity)
            {
                return BadRequest($"Stock insuficiente para el libro: {book.Title}. Disponible: {book.Stock}");
            }

            book.Stock -= detail.Quantity;
            
            // Ensure the price is current
            detail.UnitPrice = book.Price;
            detail.Subtotal = detail.Quantity * detail.UnitPrice;
        }

        // 4. Calculate totals
        sale.Subtotal = sale.SaleDetails.Sum(d => d.Subtotal);
        sale.Tax = sale.Subtotal * 0.15m;
        sale.Total = sale.Subtotal + sale.Tax;

        _context.Sales.Add(sale);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetSale), new { id = sale.Id }, sale);
    }
}
