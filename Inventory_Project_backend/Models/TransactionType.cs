using System;
using System.Collections.Generic;

namespace Inventory_Project.Models;

public partial class TransactionType
{
    public int Id { get; set; }

    public string? Name { get; set; }

    public virtual ICollection<StockLedger> StockLedgers { get; set; } = new List<StockLedger>();
}
