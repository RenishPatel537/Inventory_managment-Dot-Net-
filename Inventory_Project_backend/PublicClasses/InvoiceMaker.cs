using Inventory_Project.DTOs.Bill;
using Inventory_Project.Models;
using Microsoft.EntityFrameworkCore;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace Inventory_Project.PublicClasses
{
    public class InvoiceMaker
    {
        private readonly InventoryContext _context;

        public InvoiceMaker(InventoryContext context)
        {
            _context = context;
        }
        public String GenrateInvoice(BillCreateDto request)
        {
            QuestPDF.Settings.License = QuestPDF.Infrastructure.LicenseType.Community;

            var filepath = Path.Combine(Directory.GetCurrentDirectory(), "Invoices");

            if (!Directory.Exists(filepath)) {
                Directory.CreateDirectory(filepath);

            }

            var pdfPath = Path.Combine(filepath, $"Invoice_{request.BillNo}.pdf");

            try
            {

                var document = Document.Create(container =>
                {
                    container.Page(page =>
                    {
                        page.Margin(30);

                        // ========== HEADER ==========
                        page.Header().Row(row =>
                        {
                            row.RelativeItem().Column(col =>
                            {
                                col.Item().Text("🚀 My Company Pvt Ltd")
                                    .FontSize(20).Bold();

                                col.Item().Text("Email: info@mycompany.com");
                                col.Item().Text("Phone: +91 98765 43210");
                                col.Item().Text("Address: Ahmedabad, India");
                            });
                        });

                        // ========== CONTENT ==========
                        page.Content().PaddingVertical(10).Column(col =>
                        {
                            col.Item().Text($"Invoice for {request.CustomerName}")
                            .FontSize(16)
                            .Bold();


                            col.Item().Table(table =>
                            {
                                // Define columns
                                table.ColumnsDefinition(columns =>
                                {
                                    columns.RelativeColumn(4);  // Product
                                    columns.RelativeColumn(2);  // Qty
                                    columns.RelativeColumn(2);  // Price
                                    columns.RelativeColumn(2);  // Total
                                });

                                // Table header
                                table.Header(header =>
                                {
                                    header.Cell().Text("Product").Bold();
                                    header.Cell().Text("Qty").Bold();
                                    header.Cell().Text("Price").Bold();
                                    header.Cell().Text("Total").Bold();
                                });

                                // Table rows
                                foreach (var item in request.Items)
                                {
                                    var ProductName = _context.Products.Where(p => p.Id == item.Productid).Select(item => item.Name).FirstOrDefault();

                                    table.Cell().Text(ProductName);
                                    table.Cell().Text(item.Quantity.ToString());
                                    table.Cell().Text(item.UnitPrice.ToString());
                                    table.Cell().Text(item.TotalPrice.ToString());
                                }

                                // Grand Total row
                                table.Cell().ColumnSpan(3).AlignRight().Text("Grand Total").Bold();
                                table.Cell().Text(request.Items.Sum(i => i.TotalPrice).ToString()).Bold();
                            });
                        });

                        // ========== FOOTER ==========
                        page.Footer().AlignCenter().Text("Thank you for your business!")
                            .FontSize(12).Italic();
                    });
                });

                document.GeneratePdf(pdfPath);
            }
            catch (Exception ex) { 
                return ex.Message;
            
            }

            return "";
        }
    }
}
