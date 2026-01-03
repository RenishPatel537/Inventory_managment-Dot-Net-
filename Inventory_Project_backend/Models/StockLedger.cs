using System;
using System.Collections.Generic;

namespace Inventory_Project.Models;

public partial class StockLedger
{
    public int Id { get; set; }

    public int? Productid { get; set; }

    public int? TransactionTypeId { get; set; }

    public int? Quantity { get; set; }

    public DateOnly? TransactionDate { get; set; }

    public int? ReferenceId { get; set; }

    public string? Remarks { get; set; }

    public virtual Product? Product { get; set; }

    public virtual TransactionType? TransactionType { get; set; }
}
