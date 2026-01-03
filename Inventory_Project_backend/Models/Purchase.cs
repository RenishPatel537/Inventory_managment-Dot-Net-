using System;
using System.Collections.Generic;

namespace Inventory_Project.Models;

public partial class Purchase
{
    public int Id { get; set; }

    public int? Supplierid { get; set; }

    public DateOnly? PurchaseDate { get; set; }

    public decimal? TotalAmount { get; set; }

    public string? Remarks { get; set; }

    public int? UserId { get; set; }

    public DateOnly ModifiedDate { get; set; }

    public virtual ICollection<PurchaseDetail> PurchaseDetails { get; set; } = new List<PurchaseDetail>();

    public virtual Supplier? Supplier { get; set; }

    public virtual User? User { get; set; }
}
