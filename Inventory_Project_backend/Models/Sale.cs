using System;
using System.Collections.Generic;

namespace Inventory_Project.Models;

public partial class Sale
{
    public int Id { get; set; }

    public DateOnly? SalesDate { get; set; }

    public decimal? TotalAmount { get; set; }

    public string? CustomerName { get; set; }

    public string? Remarks { get; set; }

    public int? UserId { get; set; }

    public DateTime ModifiedDate { get; set; }

    public string? PaymentMethod { get; set; }

    public string? PaymentStatus { get; set; }

    public decimal? PaidAmount { get; set; }

    public decimal? DueAmount { get; set; }

    public virtual ICollection<Payment> Payments { get; set; } = new List<Payment>();

    public virtual ICollection<SalesDetail> SalesDetails { get; set; } = new List<SalesDetail>();

    public virtual User? User { get; set; }
}
